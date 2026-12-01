import logging
import os
from contextlib import asynccontextmanager
from pathlib import Path

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from dotenv import load_dotenv

from api import auth, farms, claims, reports, satellite, chat, notifications, verify
from services.earth_engine import initialize_earth_engine

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)
from middleware.error_handler import (
    http_exception_handler,
    validation_exception_handler,
    generic_exception_handler,
)
from fastapi.exceptions import RequestValidationError
from starlette.exceptions import HTTPException as StarletteHTTPException

load_dotenv(Path(__file__).resolve().parent / ".env")


@asynccontextmanager
async def lifespan(app: FastAPI):
    app.state.earth_engine_enabled = False

    from utils.database import (
        is_demo_mode,
        ensure_farms_data_integrity,
        check_database_connectivity,
        enable_demo_mode,
    )

    # If DATABASE_URL points at a dead/unreachable Postgres (common when a
    # Supabase project is paused or deleted), fall back to bundled demo JSON
    # so login and core demo flows keep working in production.
    if not is_demo_mode() and not check_database_connectivity():
        enable_demo_mode("production database unreachable at startup")

    if is_demo_mode():
        if not ensure_farms_data_integrity():
            logger.critical("Demo farm data is corrupted and could not be restored from backup")

    try:
        from services.earth_engine import get_earth_engine_startup_diagnostics

        diagnostics = get_earth_engine_startup_diagnostics()
        logger.info(
            "Earth Engine credential diagnostics: env_set=%s configured_path=%s resolved_path=%s exists=%s readable=%s source=%s revision=%s",
            diagnostics["environment_set"],
            diagnostics["configured_path"],
            diagnostics["resolved_path"],
            diagnostics["exists"],
            diagnostics["readable"],
            diagnostics["source"],
            diagnostics["runtime_revision"],
        )
        initialized = initialize_earth_engine()
        logger.info(
            "Earth Engine initialization success=%s revision=%s",
            initialized,
            diagnostics["runtime_revision"],
        )
        if initialized:
            logger.info("✅ Earth Engine initialized successfully")
            app.state.earth_engine_enabled = True
        else:
            logger.warning("Google Earth Engine unavailable; live satellite processing is unavailable")
    except Exception as exc:
        logger.error("❌ Earth Engine initialization failed: %s", exc)
        app.state.earth_engine_enabled = False

    app.state.satellite_cache = {}
    if app.state.earth_engine_enabled:
        import threading

        def _warm_cache():
            try:
                from services.satellite_service import get_sentinel_imagery, NAGA_CENTER
                lat, lng = NAGA_CENTER
                for warmup_date in ("2024-10-14", "2024-11-01"):
                    try:
                        result = get_sentinel_imagery(lat, lng, warmup_date, buffer_km=10.0)
                        app.state.satellite_cache[f"{lat}_{lng}_{warmup_date}"] = result
                    except Exception:
                        pass
                logger.info("Satellite tile cache warmed for Naga City (%d entries)", len(app.state.satellite_cache))
            except Exception as exc:
                logger.warning("Satellite cache warmup skipped: %s", exc)

        threading.Thread(target=_warm_cache, daemon=True).start()

    yield


app = FastAPI(
    title="Bantay Ani API",
    description="Satellite crop monitoring and insurance claims verification",
    version="1.0.0",
    lifespan=lifespan,
)

configured_cors_origins = [origin.strip() for origin in os.getenv("CORS_ORIGINS", "").split(",") if origin.strip()]
cors_origins = list(dict.fromkeys(configured_cors_origins + [
    "http://localhost:3000",
    "http://127.0.0.1:3000",
]))

app.add_middleware(
    CORSMiddleware,
    allow_origins=[origin.strip() for origin in cors_origins],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.add_exception_handler(StarletteHTTPException, http_exception_handler)
app.add_exception_handler(RequestValidationError, validation_exception_handler)
app.add_exception_handler(Exception, generic_exception_handler)

app.include_router(auth.router, prefix="/api", tags=["Authentication"])
app.include_router(farms.router, prefix="/api/farms", tags=["Farms"])
app.include_router(claims.router, prefix="/api/claims", tags=["Claims"])
app.include_router(reports.router, prefix="/api/reports", tags=["Reports"])
app.include_router(satellite.router, prefix="/api/satellite", tags=["Satellite"])
app.include_router(chat.router, prefix="/api/chat", tags=["Chat"])
app.include_router(notifications.router, prefix="/api/notifications", tags=["Notifications"])
app.include_router(verify.router, prefix="/api/verify", tags=["Verification"])


def _health_payload():
    from utils.database import is_demo_mode
    return {
        "success": True,
        "data": {
            "status": "healthy",
            "mode": "demo" if is_demo_mode() else "production",
        },
        "error": None,
    }


@app.get("/")
def root_health():
    """Load balancer health checks often hit `/` — keep this 200 OK."""
    return _health_payload()


@app.get("/api/health")
def health_check():
    return _health_payload()