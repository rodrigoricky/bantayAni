// Demonstration-only inundation extent. This is kept separate from farm
// geometries and is shown only for the post-disaster demonstration date.

export const DEMO_FLOOD_FEATURE = {
  type: 'Feature',
  id: 'SIMULATED-FLOOD-2024',
  properties: { label: 'Simulated inundation extent', simulated: true },
  geometry: {
    type: 'Polygon',
    coordinates: [[[123.181,13.592],[123.187,13.586],[123.194,13.584],[123.199,13.578],[123.207,13.576],[123.214,13.568],[123.207,13.561],[123.198,13.564],[123.192,13.570],[123.184,13.572],[123.177,13.579],[123.174,13.586],[123.181,13.592]]],
  },
};

export function demoFloodGeoJson() {
  return { type: 'FeatureCollection', features: [DEMO_FLOOD_FEATURE] };
}
