// Demonstration-only regional agricultural condition zones. These polygons are
// intentionally broader than registered farm parcels so the map reads as a
// continuous agricultural landscape. Coordinates use GeoJSON order.

export const DEMO_ZONE_FEATURES = [
  {
    type: 'Feature', id: 'ZONE-SW-WEST',
    properties: { label: 'Southwest fields · West', severity_pre: 'healthy', severity_post: 'low', simulated: true },
    geometry: { type: 'Polygon', coordinates: [[[123.136,13.597],[123.151,13.600],[123.168,13.588],[123.166,13.571],[123.158,13.552],[123.146,13.542],[123.137,13.550],[123.134,13.575],[123.136,13.597]]] },
  },
  {
    type: 'Feature', id: 'ZONE-SW-CENTRAL',
    properties: { label: 'Southwest fields · Central', severity_pre: 'low', severity_post: 'moderate', simulated: true },
    geometry: { type: 'Polygon', coordinates: [[[123.151,13.600],[123.173,13.598],[123.191,13.584],[123.190,13.563],[123.177,13.546],[123.158,13.552],[123.166,13.571],[123.168,13.588],[123.151,13.600]]] },
  },
  {
    type: 'Feature', id: 'ZONE-SW-EAST',
    properties: { label: 'Southwest fields · East', severity_pre: 'healthy', severity_post: 'significant', simulated: true },
    geometry: { type: 'Polygon', coordinates: [[[123.173,13.598],[123.194,13.605],[123.204,13.587],[123.190,13.563],[123.191,13.584],[123.173,13.598]]] },
  },
  {
    type: 'Feature', id: 'ZONE-SE-NORTH',
    properties: { label: 'Southeast fields · North', severity_pre: 'healthy', severity_post: 'moderate', simulated: true },
    geometry: { type: 'Polygon', coordinates: [[[123.194,13.605],[123.221,13.608],[123.231,13.594],[123.222,13.581],[123.204,13.587],[123.194,13.605]]] },
  },
  {
    type: 'Feature', id: 'ZONE-SE-EAST',
    properties: { label: 'Southeast fields · East', severity_pre: 'low', severity_post: 'significant', simulated: true },
    geometry: { type: 'Polygon', coordinates: [[[123.221,13.608],[123.251,13.604],[123.266,13.587],[123.256,13.569],[123.231,13.594],[123.221,13.608]]] },
  },
  {
    type: 'Feature', id: 'ZONE-SE-SOUTH',
    properties: { label: 'Southeast fields · South', severity_pre: 'low', severity_post: 'severe', simulated: true },
    geometry: { type: 'Polygon', coordinates: [[[123.204,13.587],[123.222,13.581],[123.231,13.594],[123.256,13.569],[123.266,13.548],[123.243,13.546],[123.226,13.557],[123.205,13.551],[123.190,13.563],[123.204,13.587]]] },
  },
  {
    type: 'Feature', id: 'ZONE-SOUTH-RIVERPLAIN',
    properties: { label: 'Southern river plain', severity_pre: 'healthy', severity_post: 'moderate', simulated: true },
    geometry: { type: 'Polygon', coordinates: [[[123.158,13.552],[123.177,13.546],[123.190,13.563],[123.205,13.551],[123.226,13.557],[123.243,13.546],[123.229,13.532],[123.196,13.535],[123.166,13.539],[123.146,13.542],[123.158,13.552]]] },
  },
];

export const DEMO_FLOOD_FEATURE = {
  type: 'Feature', id: 'SIMULATED-FLOOD-2024',
  properties: { label: 'Simulated inundation extent', simulated: true },
  geometry: {
    type: 'Polygon',
    coordinates: [[[123.181,13.592],[123.187,13.586],[123.194,13.584],[123.199,13.578],[123.207,13.576],[123.214,13.568],[123.207,13.561],[123.198,13.564],[123.192,13.570],[123.184,13.572],[123.177,13.579],[123.174,13.586],[123.181,13.592]]],
  },
};

export function demoZonesGeoJson() {
  return { type: 'FeatureCollection', features: DEMO_ZONE_FEATURES };
}

export function demoFloodGeoJson() {
  return { type: 'FeatureCollection', features: [DEMO_FLOOD_FEATURE] };
}
