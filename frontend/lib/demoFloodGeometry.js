// Demonstration-only inundation extent. This is kept separate from farm
// geometries and is shown only for the post-disaster demonstration date.

export const DEMO_FLOOD_FEATURE = {
  type: 'Feature',
  id: 'SIMULATED-FLOOD-2024',
  properties: { label: 'Simulated inundation extent', simulated: true },
  geometry: {
    type: 'Polygon',
    // A narrow, irregular low-lying corridor for the demonstration only.
    // The extra vertices follow the river/field transition instead of forming
    // a large angular block over the agricultural landscape.
    coordinates: [[[123.178,13.586],[123.180,13.588],[123.184,13.587],[123.187,13.585],[123.191,13.584],[123.195,13.582],[123.198,13.579],[123.202,13.578],[123.206,13.575],[123.210,13.572],[123.213,13.569],[123.212,13.566],[123.209,13.564],[123.206,13.565],[123.202,13.567],[123.198,13.569],[123.194,13.571],[123.190,13.573],[123.187,13.575],[123.183,13.576],[123.180,13.579],[123.176,13.582],[123.178,13.586]]],
  },
};

export function demoFloodGeoJson() {
  return { type: 'FeatureCollection', features: [DEMO_FLOOD_FEATURE] };
}
