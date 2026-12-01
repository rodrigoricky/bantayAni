'use client';

import { useEffect, useMemo, useState } from 'react';
import {
  GeoJSON,
  MapContainer,
  Marker,
  Pane,
  Polygon,
  Popup,
  TileLayer,
  Tooltip,
  useMap,
} from 'react-leaflet';
import L from 'leaflet';
import { ChevronDown, ChevronUp, Eye, EyeOff, Map as MapIcon, Satellite } from 'lucide-react';
import 'leaflet/dist/leaflet.css';
import { getNDVIColor } from '@/lib/ndvi';
import { useSatelliteDate } from '@/lib/SatelliteDateContext';
import { buildDemoMapFarms } from '@/lib/demoFarmGeometries';
import FarmPopup from './FarmPopup';

const BASE_LAYERS = {
  light: {
    name: 'Light cartography',
    url: 'https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png',
    attribution: '&copy; OpenStreetMap &copy; CARTO',
    fallback: {
      url: 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
      attribution: '&copy; OpenStreetMap contributors',
    },
  },
  satellite: {
    name: 'Satellite imagery',
    url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
    attribution: '&copy; Esri, Maxar, Earthstar Geographics',
    fallback: {
      url: 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
      attribution: '&copy; OpenStreetMap contributors',
    },
  },
  street: {
    name: 'Street map',
    url: 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
    attribution: '&copy; OpenStreetMap contributors',
    fallback: null,
  },
};

const SEVERITY_LEGEND = [
  { label: 'Minimal / healthy', color: '#24B487' },
  { label: 'Low / watch', color: '#96CD50' },
  { label: 'Moderate', color: '#F3CE24' },
  { label: 'Significant', color: '#FFAE2B' },
  { label: 'Severe', color: '#F37056' },
  { label: 'Evidence unavailable', color: '#9CA3AF' },
];

const MAP_SEVERITY_COLORS = {
  healthy: { fill: '#24B487', stroke: '#168F73' },
  low: { fill: '#96CD50', stroke: '#6E9F2D' },
  moderate: { fill: '#F3CE24', stroke: '#C6A414' },
  significant: { fill: '#FFAE2B', stroke: '#D77E10' },
  severe: { fill: '#F37056', stroke: '#C95143' },
  unknown: { fill: '#9CA3AF', stroke: '#717B88' },
};

function toLatLngs(polygon) {
  if (!polygon) return null;
  const geometry = polygon.type === 'Feature' ? polygon.geometry : polygon;
  if (geometry?.type === 'Polygon') {
    return geometry.coordinates.map((ring) => ring.map(([lng, lat]) => [lat, lng]));
  }
  if (geometry?.type === 'MultiPolygon') {
    return geometry.coordinates.map((poly) => poly.map((ring) => ring.map(([lng, lat]) => [lat, lng])));
  }
  if (!Array.isArray(polygon) || !polygon.length) return null;
  if (Array.isArray(polygon[0]) && typeof polygon[0][0] === 'number') {
    return polygon.map(([lng, lat]) => [lat, lng]);
  }
  return polygon.map((ring) => Array.isArray(ring) ? ring.map(([lng, lat]) => [lat, lng]) : ring);
}

function flattenLatLngs(value) {
  if (!Array.isArray(value)) return [];
  if (value.length === 2 && typeof value[0] === 'number') return [value];
  return value.flatMap(flattenLatLngs);
}

function MapBoundsController({ farms }) {
  const map = useMap();

  useEffect(() => {
    if (!farms?.length) return;
    const coords = farms.flatMap((farm) => flattenLatLngs(toLatLngs(farm.polygon)));
    if (coords.length) map.fitBounds(coords, { padding: [32, 32], maxZoom: 16 });
  }, [farms, map]);

  return null;
}

function MapSizeInvalidator() {
  const map = useMap();

  useEffect(() => {
    const container = map.getContainer();
    const invalidate = () => map.invalidateSize({ pan: false, debounceMoveend: true });

    invalidate();
    const frame = requestAnimationFrame(invalidate);
    const observer = typeof ResizeObserver !== 'undefined'
      ? new ResizeObserver(invalidate)
      : null;
    observer?.observe(container);
    window.addEventListener('resize', invalidate);

    return () => {
      cancelAnimationFrame(frame);
      observer?.disconnect();
      window.removeEventListener('resize', invalidate);
    };
  }, [map]);

  return null;
}

function ResilientTileLayer({ layer }) {
  const [useFallback, setUseFallback] = useState(false);

  useEffect(() => {
    setUseFallback(false);
  }, [layer.url]);

  const source = useFallback && layer.fallback ? layer.fallback : layer;
  return (
    <TileLayer
      attribution={source.attribution}
      url={source.url}
      maxZoom={19}
      zIndex={0}
      eventHandlers={layer.fallback ? { tileerror: () => setUseFallback(true) } : undefined}
    />
  );
}

function Toggle({ label, checked, onChange, disabled = false }) {
  return (
    <button
      type="button"
      disabled={disabled}
      onClick={() => onChange(!checked)}
      className={`flex w-full items-center justify-between gap-3 rounded-lg px-2 py-1.5 text-left text-xs transition-colors ${disabled ? 'cursor-not-allowed opacity-45' : 'hover:bg-slate-50'}`}
    >
      <span className="flex min-w-0 items-center gap-2 text-slate-700">
        {checked ? <Eye className="h-3.5 w-3.5 text-slate-500" /> : <EyeOff className="h-3.5 w-3.5 text-slate-400" />}
        <span className="truncate">{label}</span>
      </span>
      <span className={`h-2.5 w-2.5 shrink-0 rounded-sm ${checked ? 'bg-teal-600' : 'bg-slate-200'}`} />
    </button>
  );
}

function WorkspaceControls({
  activeTab,
  setActiveTab,
  collapsed,
  setCollapsed,
  baseLayer,
  setBaseLayer,
  visibleLayers,
  setVisibleLayers,
  hasReference,
  hasFlood,
  hideLayerSwitcher,
  demoMode,
}) {
  if (hideLayerSwitcher) return null;

  const toggleLayer = (key, value) => setVisibleLayers((previous) => ({ ...previous, [key]: value }));

  return (
    <div className={`absolute left-4 top-4 z-[1000] max-w-[calc(100vw-2rem)] overflow-hidden rounded-xl border border-slate-200/90 bg-white/95 shadow-[0_12px_30px_rgba(15,23,42,0.14)] backdrop-blur-sm transition-all ${collapsed ? 'w-auto' : 'w-[250px]'}`}>
      <div className="flex items-center justify-between border-b border-slate-100 px-3 py-2">
        {!collapsed && (
          <div className="flex items-center gap-1 text-[11px] font-semibold uppercase tracking-[0.08em] text-slate-400">
            <button type="button" onClick={() => setActiveTab('legend')} className={`border-b-2 px-1.5 py-1 transition-colors ${activeTab === 'legend' ? 'border-teal-600 text-slate-900' : 'border-transparent hover:text-slate-700'}`}>Legend</button>
            <button type="button" onClick={() => setActiveTab('layers')} className={`border-b-2 px-1.5 py-1 transition-colors ${activeTab === 'layers' ? 'border-teal-600 text-slate-900' : 'border-transparent hover:text-slate-700'}`}>Layers</button>
          </div>
        )}
        <button type="button" onClick={() => setCollapsed((value) => !value)} className="ml-auto rounded-md p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700" aria-label={collapsed ? 'Expand map controls' : 'Collapse map controls'}>
          {collapsed ? <ChevronDown className="h-4 w-4" /> : <ChevronUp className="h-4 w-4" />}
        </button>
      </div>

      {!collapsed && activeTab === 'legend' && (
        <div className="space-y-3 px-3 py-3">
          <div>
            <p className="mb-2 text-[11px] font-semibold text-slate-900">Agricultural condition</p>
            <div className="space-y-1.5">
              {SEVERITY_LEGEND.map((item) => (
                <div key={item.label} className="flex items-center gap-2 text-xs text-slate-600">
                  <span className="h-3 w-3 rounded-[3px] border border-white shadow-sm" style={{ backgroundColor: item.color }} />
                  <span>{item.label}</span>
                </div>
              ))}
            </div>
            {demoMode && <p className="mt-2 rounded-md bg-amber-50 px-2 py-1.5 text-[10px] leading-4 text-amber-800">Demonstration geometry and conditions are simulated for visualization only.</p>}
          </div>
          <div className="border-t border-slate-100 pt-3">
            <div className="flex items-center gap-2 text-xs text-slate-600">
              <span className="h-3 w-3 rounded-[3px] border border-[#478E9A] bg-[#72BACD]/70" />
              <span>Observed flood extent</span>
            </div>
            <p className="mt-1 text-[10px] leading-4 text-slate-400">Blue indicates water-related evidence, not confirmed crop loss.</p>
          </div>
        </div>
      )}

      {!collapsed && activeTab === 'layers' && (
        <div className="space-y-3 px-3 py-3">
          <div>
            <p className="mb-1 text-[11px] font-semibold text-slate-900">Basemap</p>
            <div className="grid grid-cols-3 gap-1 rounded-lg bg-slate-50 p-1">
              {Object.entries(BASE_LAYERS).map(([key, layer]) => (
                <button key={key} type="button" onClick={() => setBaseLayer(key)} className={`rounded-md px-1.5 py-1.5 text-[10px] font-medium transition-colors ${baseLayer === key ? 'bg-white text-teal-700 shadow-sm' : 'text-slate-500 hover:text-slate-800'}`} title={layer.name}>
                  {key === 'satellite' ? <Satellite className="mx-auto h-3.5 w-3.5" /> : <MapIcon className="mx-auto h-3.5 w-3.5" />}
                  <span className="mt-0.5 block truncate">{key === 'light' ? 'Light' : key === 'satellite' ? 'Satellite' : 'Street'}</span>
                </button>
              ))}
            </div>
          </div>
          <div>
            <p className="mb-1 text-[11px] font-semibold text-slate-900">Analytical layers</p>
            <Toggle label="Farm parcels" checked={visibleLayers.farms} onChange={(value) => toggleLayer('farms', value)} />
            <Toggle label="NDVI tile" checked={visibleLayers.ndvi} onChange={(value) => toggleLayer('ndvi', value)} disabled={!visibleLayers.hasNdvi} />
            <Toggle label="Reference boundaries" checked={visibleLayers.reference} onChange={(value) => toggleLayer('reference', value)} disabled={!hasReference} />
            <Toggle label="Observed flood extent" checked={visibleLayers.flood} onChange={(value) => toggleLayer('flood', value)} disabled={!hasFlood} />
          </div>
        </div>
      )}
    </div>
  );
}

export default function MapView({
  farms = [],
  center = [13.6192, 123.1814],
  ndviTileUrl = null,
  zoom = 15,
  onFarmSelect,
  onFarmClick,
  selectedFarm,
  satellite = false,
  demoMode = false,
  singleFarm,
  highlightFarm,
  hideDateOverlay = false,
  hideLayerSwitcher = false,
  hideLegend = false,
  hideZoomControls = false,
  dateLoading = false,
  drawingMode = false,
  drawingVertices = [],
  onMapClick,
  finishedPolygon,
  editableVertices = null,
  onVertexMove,
  referenceGeoJson = null,
  floodGeoJson = null,
}) {
  const handleFarmClick = onFarmClick || onFarmSelect;
  const { satelliteDate } = useSatelliteDate();
  const [baseLayer, setBaseLayer] = useState(satellite ? 'satellite' : 'light');
  const [activeTab, setActiveTab] = useState('legend');
  const [controlsCollapsed, setControlsCollapsed] = useState(false);
  const [hoveredFarmId, setHoveredFarmId] = useState(null);
  const [visibleLayers, setVisibleLayers] = useState({ farms: true, ndvi: true, reference: true, flood: true, hasNdvi: Boolean(ndviTileUrl) });

  useEffect(() => {
    setVisibleLayers((previous) => ({ ...previous, hasNdvi: Boolean(ndviTileUrl) }));
  }, [ndviTileUrl]);

  useEffect(() => {
    setBaseLayer(satellite ? 'satellite' : 'light');
  }, [satellite]);

  const displayFarms = useMemo(() => (
    demoMode
      ? buildDemoMapFarms(farms, satelliteDate, singleFarm)
      : (singleFarm ? [singleFarm] : farms)
  ), [demoMode, farms, satelliteDate, singleFarm]);
  const layer = BASE_LAYERS[baseLayer] || BASE_LAYERS.light;

  return (
    <div className={`relative min-h-[300px] h-full w-full ${drawingMode ? 'cursor-crosshair' : ''}`}>
      <MapContainer
        center={center}
        zoom={zoom}
        minZoom={11}
        maxZoom={18}
        zoomControl={!hideZoomControls}
        className="z-0 h-full w-full"
        style={{ height: '100%', width: '100%' }}
        scrollWheelZoom={!drawingMode}
        dragging={!drawingMode}
        doubleClickZoom={!drawingMode}
        touchZoom={!drawingMode}
        boxZoom={!drawingMode}
        preferCanvas
      >
        <MapSizeInvalidator />
        <ResilientTileLayer layer={layer} />
        <Pane name="reference-boundaries" style={{ zIndex: 410 }}>
          {visibleLayers.reference && referenceGeoJson && <GeoJSON data={referenceGeoJson} pathOptions={{ color: '#64748B', weight: 1, opacity: 0.55, fillOpacity: 0 }} />}
        </Pane>
        <Pane name="raster-analysis" style={{ zIndex: 420 }}>
          {visibleLayers.ndvi && ndviTileUrl && <TileLayer url={ndviTileUrl} opacity={0.48} zIndex={0} maxZoom={18} />}
          {visibleLayers.flood && floodGeoJson && <GeoJSON data={floodGeoJson} pathOptions={{ color: '#478E9A', weight: 1.2, opacity: 0.9, fillColor: '#72BACD', fillOpacity: 0.35 }} />}
        </Pane>
        {drawingMode && onMapClick && <MapClickHandler onClick={onMapClick} />}
        <MapBoundsController farms={displayFarms} />

        {drawingVertices.length >= 2 && <Polygon positions={drawingVertices.map((vertex) => [vertex.lat, vertex.lng])} pathOptions={{ color: '#168f73', fillColor: '#24B487', fillOpacity: 0.25, weight: 1.5, dashArray: '4 4' }} />}
        {finishedPolygon?.length >= 3 && <Polygon positions={finishedPolygon.map((vertex) => [vertex.lat, vertex.lng])} pathOptions={{ color: '#168f73', fillColor: '#24B487', fillOpacity: 0.4, weight: 1.5 }} />}
        {editableVertices?.map((vertex, index) => (
          <Marker
            key={`vertex-${index}`}
            position={[vertex.lat, vertex.lng]}
            draggable
            icon={L.divIcon({ className: 'vertex-handle', iconSize: [14, 14], iconAnchor: [7, 7], html: '<div style="width:14px;height:14px;border-radius:50%;background:#fff;border:2px solid #168f73;box-shadow:0 1px 3px rgba(0,0,0,0.2);"></div>' })}
            eventHandlers={{ dragend: (event) => { const { lat, lng } = event.target.getLatLng(); onVertexMove?.(index, { lat, lng }); } }}
          />
        ))}

        <Pane name="farm-parcels" style={{ zIndex: 430 }}>
        {visibleLayers.farms && !drawingMode && displayFarms.map((farm) => {
          const positions = toLatLngs(farm.polygon);
          if (!positions?.length) return null;
          const isUnknown = dateLoading || farm.status === 'UNKNOWN' || farm.health_status === 'unknown';
          const ndviColors = isUnknown
            ? MAP_SEVERITY_COLORS.unknown
            : (farm.demo_severity ? MAP_SEVERITY_COLORS[farm.demo_severity] : getNDVIColor(farm.latest_ndvi));
          const isSelected = selectedFarm?.id === farm.id || highlightFarm?.id === farm.id;
          const isHovered = hoveredFarmId === farm.id;
          return (
            <Polygon
              key={farm.id}
              positions={positions}
              pathOptions={{
                color: isSelected ? '#0F6470' : ndviColors.stroke,
                fillColor: ndviColors.fill,
                fillOpacity: dateLoading ? 0.18 : (isSelected || isHovered ? (baseLayer === 'satellite' ? 0.56 : 0.68) : (baseLayer === 'satellite' ? 0.46 : 0.58)),
                weight: isSelected ? 2.6 : (isHovered ? 1.8 : 1.1),
                opacity: isSelected || isHovered ? 1 : 0.88,
                className: 'bantayani-parcel-overlay',
              }}
              eventHandlers={{ click: () => handleFarmClick?.(farm), mouseover: () => setHoveredFarmId(farm.id), mouseout: () => setHoveredFarmId(null) }}
            >
              <Tooltip direction="top" sticky>
                {farm.id} · {farm.demo_severity || farm.status || 'Evidence unavailable'}
              </Tooltip>
              {!demoMode && <Popup><FarmPopup farm={farm} /></Popup>}
            </Polygon>
          );
        })}
        </Pane>
      </MapContainer>

      {!hideLegend && <WorkspaceControls activeTab={activeTab} setActiveTab={setActiveTab} collapsed={controlsCollapsed} setCollapsed={setControlsCollapsed} baseLayer={baseLayer} setBaseLayer={setBaseLayer} visibleLayers={visibleLayers} setVisibleLayers={setVisibleLayers} hasReference={Boolean(referenceGeoJson)} hasFlood={Boolean(floodGeoJson)} hideLayerSwitcher={hideLayerSwitcher} demoMode={demoMode} />}

      {satellite && !hideDateOverlay && (
        <div className="pointer-events-none absolute left-4 top-[190px] z-[900] rounded-lg border border-slate-200/90 bg-white/95 px-3 py-2 shadow-sm backdrop-blur-sm">
          <p className="text-[10px] font-semibold uppercase tracking-[0.08em] text-slate-400">Observation date</p>
          <p className="mt-0.5 font-mono text-xs font-semibold text-slate-800">{satelliteDate}</p>
        </div>
      )}
    </div>
  );
}

function MapClickHandler({ onClick }) {
  const map = useMap();
  useEffect(() => {
    const handler = (event) => onClick({ lat: event.latlng.lat, lng: event.latlng.lng });
    map.on('click', handler);
    return () => map.off('click', handler);
  }, [map, onClick]);
  return null;
}
