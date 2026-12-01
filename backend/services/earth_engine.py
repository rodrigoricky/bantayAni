"""Google Earth Engine initialization with graceful demo fallback."""

import json
import logging
import os
import tempfile
from pathlib import Path

logger = logging.getLogger(__name__)

EE_AVAILABLE = False
_ee = None
RENDER_CREDENTIALS_PATH = Path("/etc/secrets/earth-engine-key.json")


def get_runtime_revision():
    """Return a non-secret build revision when the host exposes one."""
    for key in ("RENDER_GIT_COMMIT", "GIT_COMMIT", "COMMIT_SHA", "SOURCE_VERSION"):
        value = os.getenv(key, "").strip()
        if value:
            return value
    return "unknown"


def resolve_earth_engine_credentials_path():
    """Resolve the configured key path without assuming a container layout.

    Render provides an absolute secret-file path. Local development commonly
    uses ``./credentials/earth-engine-key.json`` from the backend directory.
    An explicit environment value always wins; the repository path is only a
    local compatibility fallback when the variable is unset.
    """
    backend_root = Path(__file__).resolve().parent.parent
    configured_path = os.getenv("GOOGLE_APPLICATION_CREDENTIALS", "").strip()

    if configured_path:
        path = Path(configured_path)
        resolved = path if path.is_absolute() else backend_root / path
        # Render Secret Files are mounted outside the application directory.
        # This fallback also repairs an older relative Render setting without
        # ever reading or logging the credential contents.
        if not path.is_absolute() and RENDER_CREDENTIALS_PATH.is_file():
            return RENDER_CREDENTIALS_PATH
        return resolved

    if RENDER_CREDENTIALS_PATH.is_file():
        return RENDER_CREDENTIALS_PATH

    return backend_root / "credentials" / "earth-engine-key.json"


def get_earth_engine_startup_diagnostics():
    """Return safe credential metadata for startup logs and health debugging."""
    configured_path = os.getenv("GOOGLE_APPLICATION_CREDENTIALS", "").strip()
    resolved_path = resolve_earth_engine_credentials_path()
    exists = resolved_path.is_file()
    return {
        "environment_set": bool(configured_path),
        "configured_path": configured_path or None,
        "resolved_path": str(resolved_path),
        "exists": exists,
        "readable": exists and os.access(resolved_path, os.R_OK),
        "source": (
            "inline_environment_json" if os.getenv("GOOGLE_EE_CREDENTIALS_JSON", "").strip()
            else "render_secret_file" if resolved_path == RENDER_CREDENTIALS_PATH
            else "configured_path" if configured_path
            else "local_fallback"
        ),
        "runtime_revision": get_runtime_revision(),
    }


def initialize_earth_engine():
    global EE_AVAILABLE, _ee

    try:
        import ee as earth_engine

        _ee = earth_engine
    except ImportError:
        logger.warning("earthengine-api not installed. Using demo satellite mode.")
        return False

    inline_credentials = os.getenv("GOOGLE_EE_CREDENTIALS_JSON", "").strip()
    configured_path = os.getenv("GOOGLE_APPLICATION_CREDENTIALS", "").strip()
    creds_path = resolve_earth_engine_credentials_path()

    if inline_credentials:
        try:
            json.loads(inline_credentials)
            inline_path = Path(tempfile.gettempdir()) / "bantayani-earth-engine-key.json"
            inline_path.write_text(inline_credentials, encoding="utf-8")
            creds_path = inline_path
        except (OSError, json.JSONDecodeError) as exc:
            logger.warning("Inline Earth Engine credentials are invalid: %s", exc)
            return False

    project = os.getenv("GOOGLE_EE_PROJECT", "")
    try:
        if creds_path.exists():
            with open(creds_path) as f:
                key_data = json.load(f)
            if not project:
                project = key_data.get("project_id", "")
            credentials = _ee.ServiceAccountCredentials(
                email=key_data.get("client_email"),
                key_file=str(creds_path),
            )
            _ee.Initialize(credentials, project=project or None)
        elif configured_path:
            logger.error("Configured Earth Engine credentials file not found: %s", creds_path)
            return False
        else:
            _ee.Initialize(project=project or None)

        EE_AVAILABLE = True
        logger.info("Earth Engine initialized successfully (project=%s)", project)
        return True
    except Exception as exc:
        EE_AVAILABLE = False
        logger.warning("Earth Engine initialization failed: %s. Using demo mode.", exc)
        return False


def get_ee():
    return _ee if EE_AVAILABLE else None


def is_ee_available():
    return EE_AVAILABLE
