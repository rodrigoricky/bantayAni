'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { AttributionControl, LngLatBounds, Map, NavigationControl } from 'maplibre-gl';
import { ChevronDown, ChevronUp, Eye, EyeOff, Layers, Map as MapIcon, Satellite, X } from 'lucide-react';
import 'maplibre-gl/dist/maplibre-gl.css';
import { useSatelliteDate } from '@/lib/SatelliteDateContext';
import { buildDemoMapFarms } from '@/lib/demoFarmGeometries';
import { demoFloodGeoJson, demoZonesGeoJson } from '@/lib/demoAgriculturalZones';
import { createFeltStyle, FELT_BASE_SURFACE_LAYERS, FELT_MAP_ATTRIBUTION } from '@/lib/feltMapStyle';

const EVENT_DATE = '2024-10-25';
const COLOR_BY_SEVERITY = {
  healthy: '#78C5B2',
  low: '#A4D279',
  moderate: '#F2D369',
  significant: '#F1B85E',
  severe: '#EC8B78',
};

function geometryForFarm(farm) {
  const polygon = farm?.polygon;
  if (!polygon) return null;
  if (polygon.type === 'Feature') return polygon.geometry;
  if (polygon.type === 'Polygon' || polygon.type === 'MultiPolygon') return polygon;
  if (Array.isArray(polygon[0]) && typeof polygon[0][0] === 'number') return { type: 'Polygon', coordinates: [polygon] };
  if (Array.isArray(polygon[0]) && Array.isArray(polygon[0][0]) && typeof polygon[0][0][0] === 'number') return { type: 'Polygon', coordinates: polygon };
  return null;
}

function farmsGeoJson(farms) {
  return {
    type: 'FeatureCollection',
    features: farms.map((farm) => ({
      type: 'Feature',
      id: farm.id,
      properties: { id: farm.id, label: farm.farmer_name || farm.id, simulated: Boolean(farm.demo) },
      geometry: geometryForFarm(farm),
    })).filter((feature) => feature.geometry),
  };
}

function boundsForGeoJson(collection) {
  const points = [];
  const visit = (value) => {
    if (!Array.isArray(value)) return;
    if (value.length === 2 && typeof value[0] === 'number') points.push(value);
    else value.forEach(visit);
  };
  collection.features.forEach((feature) => visit(feature.geometry?.coordinates));
  if (!points.length) return null;
  const bounds = new LngLatBounds(points[0], points[0]);
  points.slice(1).forEach((point) => bounds.extend(point));
  return bounds;
}

function ToggleRow({ label, checked, onChange }) {
  return (
    <button type="button" onClick={() => onChange(!checked)} className="flex w-full items-center justify-between gap-2 rounded-md px-2 py-1.5 text-left text-xs text-slate-700 hover:bg-slate-50">
      <span className="flex min-w-0 items-center gap-2"><span className="text-slate-400">{checked ? <Eye className="h-3.5 w-3.5" /> : <EyeOff className="h-3.5 w-3.5" />}</span><span className="truncate">{label}</span></span>
      <span className={`h-2.5 w-2.5 rounded-sm ${checked ? 'bg-teal-600' : 'bg-slate-200'}`} />
    </button>
  );
}

function FeltMapControls({ baseLayer, setBaseLayer, layers, setLayers, collapsed, setCollapsed }) {
  const [tab, setTab] = useState('legend');
  return (
    <div className={`absolute left-4 top-4 z-20 overflow-hidden rounded-xl border border-slate-200/90 bg-white/95 shadow-[0_12px_30px_rgba(15,23,42,0.16)] backdrop-blur-sm ${collapsed ? 'w-auto' : 'w-[258px]'}`}>
      <div className="flex items-center justify-between border-b border-slate-100 px-3 py-2">
        {!collapsed && <div className="flex items-center gap-1 text-[11px] font-semibold uppercase tracking-[0.08em] text-slate-400"><button type="button" onClick={() => setTab('legend')} className={`border-b-2 px-1.5 py-1 ${tab === 'legend' ? 'border-teal-600 text-slate-900' : 'border-transparent'}`}>Legend</button><button type="button" onClick={() => setTab('layers')} className={`border-b-2 px-1.5 py-1 ${tab === 'layers' ? 'border-teal-600 text-slate-900' : 'border-transparent'}`}>Layers</button></div>}
        <button type="button" onClick={() => setCollapsed((value) => !value)} className="ml-auto rounded-md p-1 text-slate-400 hover:bg-slate-100" aria-label={collapsed ? 'Expand map controls' : 'Collapse map controls'}>{collapsed ? <ChevronDown className="h-4 w-4" /> : <ChevronUp className="h-4 w-4" />}</button>
      </div>
      {!collapsed && tab === 'legend' && <div className="space-y-3 px-3 py-3"><div><p className="mb-2 text-[11px] font-semibold text-slate-900">Agricultural condition zones</p><div className="space-y-1.5">{Object.entries(COLOR_BY_SEVERITY).map(([key, color]) => <div key={key} className="flex items-center gap-2 text-xs capitalize text-slate-600"><span className="h-3 w-3 rounded-[3px] border border-white shadow-sm" style={{ backgroundColor: color }} />{key}</div>)}</div></div><div className="border-t border-slate-100 pt-3"><div className="flex items-center gap-2 text-xs text-slate-600"><span className="h-3 w-3 rounded-[3px] border border-[#568B9B] bg-[#8CBED0]" />Simulated inundation extent</div><p className="mt-1 text-[10px] leading-4 text-slate-400">Demonstration zones and flood extent are simulated, not official land or loss records.</p></div></div>}
      {!collapsed && tab === 'layers' && <div className="space-y-3 px-3 py-3"><div><p className="mb-1 text-[11px] font-semibold text-slate-900">Basemap</p><div className="grid grid-cols-2 gap-1 rounded-lg bg-slate-50 p-1"><button type="button" onClick={() => setBaseLayer('light')} className={`rounded-md px-2 py-1.5 text-[10px] font-medium ${baseLayer === 'light' ? 'bg-white text-teal-700 shadow-sm' : 'text-slate-500'}`}><MapIcon className="mx-auto h-3.5 w-3.5" /><span className="mt-0.5 block">Light vector</span></button><button type="button" onClick={() => setBaseLayer('satellite')} className={`rounded-md px-2 py-1.5 text-[10px] font-medium ${baseLayer === 'satellite' ? 'bg-white text-teal-700 shadow-sm' : 'text-slate-500'}`}><Satellite className="mx-auto h-3.5 w-3.5" /><span className="mt-0.5 block">Satellite</span></button></div></div><div><p className="mb-1 text-[11px] font-semibold text-slate-900">Analytical layers</p><ToggleRow label="Agricultural condition zones" checked={layers.zones} onChange={(value) => setLayers((old) => ({ ...old, zones: value }))} /><ToggleRow label="Registered farm boundaries" checked={layers.farms} onChange={(value) => setLayers((old) => ({ ...old, farms: value }))} /><ToggleRow label="Simulated inundation" checked={layers.flood} onChange={(value) => setLayers((old) => ({ ...old, flood: value }))} /></div></div>}
    </div>
  );
}

export default function FeltMapView({
  farms = [],
  center = [13.6192, 123.1814],
  zoom = 12,
  selectedFarm,
  onFarmClick,
  satellite = false,
  dateLoading = false,
}) {
  const containerRef = useRef(null);
  const mapRef = useRef(null);
  const [baseLayer, setBaseLayer] = useState(satellite ? 'satellite' : 'light');
  const [layers, setLayers] = useState({ zones: true, farms: false, flood: true });
  const [collapsed, setCollapsed] = useState(false);
  const [selectedZone, setSelectedZone] = useState(null);
  const [mapError, setMapError] = useState(null);
  const { satelliteDate } = useSatelliteDate();
  const demoFarms = useMemo(() => buildDemoMapFarms(farms, satelliteDate), [farms, satelliteDate]);
  const farmData = useMemo(() => farmsGeoJson(demoFarms), [demoFarms]);
  const zoneData = useMemo(() => demoZonesGeoJson(), []);
  const floodData = useMemo(() => demoFloodGeoJson(), []);
  const callbacksRef = useRef({ onFarmClick, demoFarms });
  const hoveredZoneRef = useRef(null);

  useEffect(() => {
    callbacksRef.current = { onFarmClick, demoFarms };
  }, [onFarmClick, demoFarms]);

  useEffect(() => {
    if (!containerRef.current || mapRef.current) return undefined;
    let map;
    try {
      map = new Map({ container: containerRef.current, style: createFeltStyle(), center: [center[1], center[0]], zoom, minZoom: 10, maxZoom: 18, attributionControl: false, failIfMajorPerformanceCaveat: false });
    } catch (error) {
      console.error('BantayAni map initialization failed', error);
      setMapError(error?.message || 'Map renderer could not start');
      return undefined;
    }
    mapRef.current = map;
    map.addControl(new NavigationControl({ showCompass: false }), 'top-right');
    map.addControl(new AttributionControl({ customAttribution: FELT_MAP_ATTRIBUTION, compact: true }), 'bottom-right');
    map.on('error', (event) => {
      if (event?.error?.message) {
        console.error('BantayAni map resource error', event.error);
        setMapError(event.error.message);
      }
    });

    map.once('load', () => {
      const beforeBuildings = map.getLayer('felt-building') ? 'felt-building' : undefined;
      const firstSymbol = map.getStyle().layers.find((layer) => layer.type === 'symbol')?.id;
      map.addSource('felt-satellite', { type: 'raster', tiles: ['https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}'], tileSize: 256, attribution: '© Esri, Maxar, Earthstar Geographics' });
      map.addLayer({ id: 'felt-satellite', type: 'raster', source: 'felt-satellite', layout: { visibility: baseLayer === 'satellite' ? 'visible' : 'none' }, paint: { 'raster-opacity': 0.95 } }, beforeBuildings);
      map.addSource('felt-agricultural-zones', { type: 'geojson', data: zoneData, promoteId: 'id' });
      map.addLayer({ id: 'felt-agricultural-zones-fill', type: 'fill', source: 'felt-agricultural-zones', layout: { visibility: layers.zones ? 'visible' : 'none' }, paint: { 'fill-color': ['match', ['get', 'severity_post'], 'healthy', COLOR_BY_SEVERITY.healthy, 'low', COLOR_BY_SEVERITY.low, 'moderate', COLOR_BY_SEVERITY.moderate, 'significant', COLOR_BY_SEVERITY.significant, 'severe', COLOR_BY_SEVERITY.severe, '#9CA3AF'], 'fill-opacity': ['case', ['boolean', ['feature-state', 'hover'], false], 0.92, 0.84] } }, beforeBuildings);
      map.addLayer({ id: 'felt-agricultural-zones-boundary', type: 'line', source: 'felt-agricultural-zones', layout: { visibility: layers.zones ? 'visible' : 'none' }, paint: { 'line-color': '#FFFDF6', 'line-width': ['case', ['boolean', ['feature-state', 'selected'], false], 1.6, 0.55], 'line-opacity': 0.48 } }, beforeBuildings);
      if (firstSymbol) map.addLayer({ id: 'felt-agricultural-zone-labels', type: 'symbol', source: 'felt-agricultural-zones', layout: { 'text-field': ['get', 'label'], 'text-size': 10, 'text-font': ['Noto Sans Regular'], 'text-allow-overlap': false }, paint: { 'text-color': '#68746F', 'text-halo-color': '#FFFDF6', 'text-halo-width': 1.2, 'text-opacity': 0.72 } }, firstSymbol);
      map.addSource('felt-flood', { type: 'geojson', data: floodData, promoteId: 'id' });
      map.addLayer({ id: 'felt-flood-fill', type: 'fill', source: 'felt-flood', layout: { visibility: layers.flood ? 'visible' : 'none' }, paint: { 'fill-color': '#8CBED0', 'fill-opacity': 0.58 } }, beforeBuildings);
      map.addLayer({ id: 'felt-flood-boundary', type: 'line', source: 'felt-flood', layout: { visibility: layers.flood ? 'visible' : 'none' }, paint: { 'line-color': '#568B9B', 'line-width': 1.1, 'line-opacity': 0.82 } }, beforeBuildings);
      map.addSource('felt-farms', { type: 'geojson', data: farmData, promoteId: 'id' });
      map.addLayer({ id: 'felt-farm-fill', type: 'fill', source: 'felt-farms', layout: { visibility: layers.farms ? 'visible' : 'none' }, paint: { 'fill-color': '#FFFFFF', 'fill-opacity': 0.04 } }, beforeBuildings);
      map.addLayer({ id: 'felt-farm-boundary', type: 'line', source: 'felt-farms', layout: { visibility: layers.farms ? 'visible' : 'none' }, paint: { 'line-color': '#477F7C', 'line-width': 1.2, 'line-opacity': 0.72 } }, beforeBuildings);
      if (firstSymbol) map.addLayer({ id: 'felt-selected-farm', type: 'line', source: 'felt-farms', filter: ['==', ['get', 'id'], selectedFarm?.id || ''], paint: { 'line-color': '#176B69', 'line-width': 2.8, 'line-opacity': 1 } }, firstSymbol);
      const bounds = boundsForGeoJson(zoneData);
      if (bounds) map.fitBounds(bounds, { padding: { top: 70, right: 70, bottom: 70, left: 70 }, maxZoom: 13, duration: 0 });
      map.on('mousemove', 'felt-agricultural-zones-fill', (event) => {
        map.getCanvas().style.cursor = 'pointer';
        const feature = event.features?.[0];
        if (!feature) return;
        if (hoveredZoneRef.current !== feature.id) {
          if (hoveredZoneRef.current != null) {
            map.setFeatureState({ source: 'felt-agricultural-zones', id: hoveredZoneRef.current }, { hover: false });
          }
          hoveredZoneRef.current = feature.id;
          map.setFeatureState({ source: 'felt-agricultural-zones', id: feature.id }, { hover: true });
        }
      });
      map.on('mouseleave', 'felt-agricultural-zones-fill', () => {
        map.getCanvas().style.cursor = '';
        if (hoveredZoneRef.current != null) {
          map.setFeatureState({ source: 'felt-agricultural-zones', id: hoveredZoneRef.current }, { hover: false });
          hoveredZoneRef.current = null;
        }
      });
      map.on('click', 'felt-agricultural-zones-fill', (event) => {
        const feature = event.features?.[0];
        if (!feature) return;
        map.queryRenderedFeatures(event.point, { layers: ['felt-agricultural-zones-fill'] }).forEach((item) => {
          if (item.id !== feature.id) map.setFeatureState({ source: 'felt-agricultural-zones', id: item.id }, { selected: false });
        });
        setSelectedZone(feature.properties);
        map.setFeatureState({ source: 'felt-agricultural-zones', id: feature.id }, { selected: true });
      });
      map.on('click', 'felt-farm-fill', (event) => {
        const feature = event.features?.[0];
        const farm = callbacksRef.current.demoFarms.find((item) => item.id === feature?.properties?.id);
        if (farm) callbacksRef.current.onFarmClick?.(farm);
      });
    });

    const resize = () => map.resize();
    const observer = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(resize) : null;
    if (containerRef.current) observer?.observe(containerRef.current);
    window.addEventListener('resize', resize);
    return () => { observer?.disconnect(); window.removeEventListener('resize', resize); map.remove(); mapRef.current = null; };
  // The map is intentionally initialized once; date and layer state are applied below.
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const map = mapRef.current;
    if (!map?.isStyleLoaded()) return;
    const post = String(satelliteDate || EVENT_DATE) >= EVENT_DATE;
    const severityKey = post ? 'severity_post' : 'severity_pre';
    if (map.getLayer('felt-agricultural-zones-fill')) map.setPaintProperty('felt-agricultural-zones-fill', 'fill-color', ['match', ['get', severityKey], 'healthy', COLOR_BY_SEVERITY.healthy, 'low', COLOR_BY_SEVERITY.low, 'moderate', COLOR_BY_SEVERITY.moderate, 'significant', COLOR_BY_SEVERITY.significant, 'severe', COLOR_BY_SEVERITY.severe, '#9CA3AF']);
    if (map.getLayer('felt-satellite')) map.setLayoutProperty('felt-satellite', 'visibility', baseLayer === 'satellite' ? 'visible' : 'none');
    FELT_BASE_SURFACE_LAYERS.forEach((id) => { if (map.getLayer(id)) map.setLayoutProperty(id, 'visibility', baseLayer === 'satellite' && id !== 'felt-waterway' ? 'none' : 'visible'); });
  }, [baseLayer, satelliteDate]);

  useEffect(() => {
    const map = mapRef.current;
    if (!map?.isStyleLoaded()) return;
    [['felt-agricultural-zones-fill', layers.zones], ['felt-agricultural-zones-boundary', layers.zones], ['felt-agricultural-zone-labels', layers.zones], ['felt-flood-fill', layers.flood], ['felt-flood-boundary', layers.flood], ['felt-farm-fill', layers.farms], ['felt-farm-boundary', layers.farms]].forEach(([id, enabled]) => { if (map.getLayer(id)) map.setLayoutProperty(id, 'visibility', enabled ? 'visible' : 'none'); });
  }, [layers]);

  useEffect(() => {
    const map = mapRef.current;
    if (!map?.isStyleLoaded() || !map.getLayer('felt-selected-farm')) return;
    map.setFilter('felt-selected-farm', ['==', ['get', 'id'], selectedFarm?.id || '']);
  }, [selectedFarm]);

  useEffect(() => {
    const map = mapRef.current;
    const source = map?.getSource('felt-farms');
    if (source?.setData) source.setData(farmData);
  }, [farmData]);

  return (
    <div className="felt-map relative h-full min-h-[360px] w-full overflow-hidden bg-[#F2F1E9]">
      <div ref={containerRef} className="absolute inset-0" />
      <FeltMapControls baseLayer={baseLayer} setBaseLayer={setBaseLayer} layers={layers} setLayers={setLayers} collapsed={collapsed} setCollapsed={setCollapsed} />
      <div className="pointer-events-none absolute bottom-3 left-4 z-10 rounded-md border border-amber-200/80 bg-amber-50/95 px-2.5 py-1.5 text-[10px] text-amber-800 shadow-sm">Simulated agricultural zones · not official land records</div>
      {mapError && <div className="absolute left-1/2 top-4 z-30 max-w-[min(560px,calc(100vw-2rem))] -translate-x-1/2 rounded-md border border-red-200 bg-white/95 px-3 py-2 text-xs text-red-700 shadow-sm">Vector map failed to load: {mapError}</div>}
      {selectedZone && <div className="absolute right-4 top-4 z-20 w-[286px] max-w-[calc(100vw-2rem)] rounded-xl border border-slate-200/90 bg-white/95 p-4 shadow-[0_12px_30px_rgba(15,23,42,0.16)] backdrop-blur-sm"><div className="flex items-start justify-between gap-2"><div><p className="text-[10px] font-semibold uppercase tracking-[0.08em] text-slate-400">Agricultural condition zone</p><h3 className="mt-1 text-sm font-semibold text-slate-900">{selectedZone.label}</h3></div><button type="button" onClick={() => setSelectedZone(null)} className="rounded-md p-1 text-slate-400 hover:bg-slate-100" aria-label="Close zone details"><X className="h-4 w-4" /></button></div><div className="mt-4 border-t border-slate-100 pt-3 text-xs text-slate-600"><div className="flex items-center justify-between"><span>Current demonstration condition</span><span className="font-semibold capitalize text-slate-900">{String(String(satelliteDate || EVENT_DATE) >= EVENT_DATE ? selectedZone.severity_post : selectedZone.severity_pre)}</span></div><p className="mt-3 leading-5 text-slate-400">Regional visualization only. Confirmed crop loss requires parcel-level evidence and validated observations.</p></div></div>}
    </div>
  );
}
