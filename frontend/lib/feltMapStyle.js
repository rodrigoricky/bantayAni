const OPENFREEMAP_TILES = 'https://tiles.openfreemap.org/backup_planet';
const OPENFREEMAP_GLYPHS = 'https://tiles.openfreemap.org/fonts/{fontstack}/{range}.pbf';
const OPENFREEMAP_SPRITE = 'https://tiles.openfreemap.org/sprites/ofm_f384/ofm';

const lineGeometry = ['match', ['geometry-type'], ['LineString', 'MultiLineString'], true, false];
const polygonGeometry = ['match', ['geometry-type'], ['Polygon', 'MultiPolygon'], true, false];

export const FELT_MAP_ATTRIBUTION = '© OpenFreeMap © OpenMapTiles © OpenStreetMap contributors';

export function createFeltStyle() {
  return {
    version: 8,
    name: 'BantayAni Felt Cartography',
    glyphs: OPENFREEMAP_GLYPHS,
    sprite: OPENFREEMAP_SPRITE,
    sources: {
      openmaptiles: { type: 'vector', url: OPENFREEMAP_TILES },
    },
    layers: [
      { id: 'felt-background', type: 'background', paint: { 'background-color': '#F2F1E9' } },
      { id: 'felt-park', type: 'fill', source: 'openmaptiles', 'source-layer': 'park', filter: polygonGeometry, paint: { 'fill-color': '#DCE8D1', 'fill-opacity': 0.72 } },
      { id: 'felt-landcover-wood', type: 'fill', source: 'openmaptiles', 'source-layer': 'landcover', filter: ['all', polygonGeometry, ['==', ['get', 'class'], 'wood']], paint: { 'fill-color': '#D7E5CF', 'fill-opacity': 0.78 } },
      { id: 'felt-landuse-residential', type: 'fill', source: 'openmaptiles', 'source-layer': 'landuse', filter: ['all', polygonGeometry, ['==', ['get', 'class'], 'residential']], paint: { 'fill-color': '#ECEAE4', 'fill-opacity': 0.8 } },
      { id: 'felt-landuse-farmland', type: 'fill', source: 'openmaptiles', 'source-layer': 'landuse', filter: ['all', polygonGeometry, ['==', ['get', 'class'], 'farmland']], paint: { 'fill-color': '#E8E4CE', 'fill-opacity': 0.5 } },
      { id: 'felt-water', type: 'fill', source: 'openmaptiles', 'source-layer': 'water', filter: polygonGeometry, paint: { 'fill-color': '#AEC5D5', 'fill-opacity': 0.9 } },
      { id: 'felt-waterway', type: 'line', source: 'openmaptiles', 'source-layer': 'waterway', filter: lineGeometry, paint: { 'line-color': '#8FB8C7', 'line-width': ['interpolate', ['linear'], ['zoom'], 10, 0.5, 15, 1.8, 18, 3] } },
      { id: 'felt-building', type: 'fill', source: 'openmaptiles', 'source-layer': 'building', filter: polygonGeometry, paint: { 'fill-color': '#D9D6CF', 'fill-opacity': 0.68, 'fill-outline-color': '#C8C5BD' } },
      { id: 'felt-road-casing', type: 'line', source: 'openmaptiles', 'source-layer': 'transportation', filter: ['all', lineGeometry, ['match', ['get', 'class'], ['motorway', 'trunk', 'primary', 'secondary', 'tertiary'], true, false]], paint: { 'line-color': '#D5D2C9', 'line-opacity': 0.72, 'line-width': ['interpolate', ['linear'], ['zoom'], 10, 0.7, 13, 1.6, 16, 3.6, 18, 5] } },
      { id: 'felt-road-surface', type: 'line', source: 'openmaptiles', 'source-layer': 'transportation', filter: ['all', lineGeometry, ['match', ['get', 'class'], ['motorway', 'trunk', 'primary', 'secondary', 'tertiary'], true, false]], paint: { 'line-color': '#FFFDF6', 'line-width': ['interpolate', ['linear'], ['zoom'], 10, 0.4, 13, 1, 16, 2.4, 18, 3.6] } },
      { id: 'felt-road-minor', type: 'line', source: 'openmaptiles', 'source-layer': 'transportation', filter: ['all', lineGeometry, ['match', ['get', 'class'], ['minor', 'service', 'track', 'path'], true, false]], paint: { 'line-color': '#FFFDF6', 'line-opacity': 0.78, 'line-width': ['interpolate', ['linear'], ['zoom'], 13, 0.25, 16, 0.8, 18, 2] } },
      { id: 'felt-water-label', type: 'symbol', source: 'openmaptiles', 'source-layer': 'water_name', layout: { 'text-field': ['coalesce', ['get', 'name'], ['get', 'name:en']], 'text-size': ['interpolate', ['linear'], ['zoom'], 11, 10, 15, 13], 'text-font': ['Noto Sans Italic'] }, paint: { 'text-color': '#628D9A', 'text-halo-color': '#F2F1E9', 'text-halo-width': 0.9 } },
      { id: 'felt-road-label', type: 'symbol', source: 'openmaptiles', 'source-layer': 'transportation_name', filter: ['all', lineGeometry, ['has', 'name']], layout: { 'symbol-placement': 'line', 'text-field': ['coalesce', ['get', 'name'], ['get', 'name:en']], 'text-size': ['interpolate', ['linear'], ['zoom'], 13, 9, 16, 12], 'text-font': ['Noto Sans Regular'], 'text-padding': 2 }, paint: { 'text-color': '#68746F', 'text-halo-color': '#FFFDF6', 'text-halo-width': 0.9, 'text-opacity': 0.9 } },
      { id: 'felt-place-label', type: 'symbol', source: 'openmaptiles', 'source-layer': 'place', filter: ['match', ['get', 'class'], ['city', 'town', 'village', 'suburb', 'neighbourhood'], true, false], layout: { 'text-field': ['coalesce', ['get', 'name'], ['get', 'name:en']], 'text-size': ['interpolate', ['linear'], ['zoom'], 10, 11, 14, 15], 'text-font': ['Noto Sans Regular'] }, paint: { 'text-color': '#68746F', 'text-halo-color': '#FFFDF6', 'text-halo-width': 1 } },
    ],
  };
}

export const FELT_BASE_SURFACE_LAYERS = ['felt-park', 'felt-landcover-wood', 'felt-landuse-residential', 'felt-landuse-farmland', 'felt-water', 'felt-waterway'];
