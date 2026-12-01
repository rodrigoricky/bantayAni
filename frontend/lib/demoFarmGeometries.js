// Frontend-only demonstration parcels traced from the agricultural field
// patterns south and southeast of Naga City. These are not cadastral records.
// Coordinates are GeoJSON order: [longitude, latitude].

export const DEMO_EVENT_DATE = '2024-10-25';

export const DEMO_FIELD_FEATURES = [
  { type: 'Feature', id: 'BUK-001', properties: { cluster: 'southwest', crop: 'Rice' }, geometry: { type: 'Polygon', coordinates: [[[123.1662,13.5876],[123.1718,13.5901],[123.1786,13.5887],[123.1811,13.5834],[123.1767,13.5789],[123.1694,13.5802],[123.1654,13.5845],[123.1662,13.5876]]] } },
  { type: 'Feature', id: 'BUK-002', properties: { cluster: 'southwest', crop: 'Rice' }, geometry: { type: 'Polygon', coordinates: [[[123.1843,13.5899],[123.1898,13.5912],[123.1952,13.5878],[123.1941,13.5821],[123.1882,13.5795],[123.183,13.5828],[123.1821,13.587],[123.1843,13.5899]]] } },
  { type: 'Feature', id: 'BUK-003', properties: { cluster: 'southwest', crop: 'Corn' }, geometry: { type: 'Polygon', coordinates: [[[123.1584,13.5748],[123.164,13.5779],[123.1705,13.5755],[123.1722,13.5699],[123.1676,13.5652],[123.1613,13.5668],[123.1571,13.5706],[123.1584,13.5748]]] } },
  { type: 'Feature', id: 'BUK-004', properties: { cluster: 'southwest', crop: 'Rice' }, geometry: { type: 'Polygon', coordinates: [[[123.1774,13.5721],[123.1832,13.5746],[123.1886,13.5718],[123.1903,13.5662],[123.1867,13.5624],[123.1801,13.5639],[123.1758,13.5682],[123.1774,13.5721]]] } },
  { type: 'Feature', id: 'DEMO-FIELD-05', properties: { cluster: 'southwest', crop: 'Rice' }, geometry: { type: 'Polygon', coordinates: [[[123.1968,13.5768],[123.2024,13.5791],[123.2087,13.5762],[123.2094,13.5707],[123.2041,13.567],[123.198,13.5688],[123.1949,13.5727],[123.1968,13.5768]]] } },
  { type: 'Feature', id: 'DEMO-FIELD-06', properties: { cluster: 'southwest', crop: 'Corn' }, geometry: { type: 'Polygon', coordinates: [[[123.2131,13.5789],[123.2187,13.5802],[123.224,13.5761],[123.2228,13.5704],[123.2176,13.5676],[123.212,13.5709],[123.2108,13.575],[123.2131,13.5789]]] } },
  { type: 'Feature', id: 'DEMO-FIELD-07', properties: { cluster: 'southeast', crop: 'Rice' }, geometry: { type: 'Polygon', coordinates: [[[123.2298,13.5902],[123.2354,13.5936],[123.242,13.5914],[123.2451,13.5864],[123.2414,13.5819],[123.2349,13.5826],[123.2305,13.5856],[123.2298,13.5902]]] } },
  { type: 'Feature', id: 'DEMO-FIELD-08', properties: { cluster: 'southeast', crop: 'Rice' }, geometry: { type: 'Polygon', coordinates: [[[123.2478,13.5941],[123.2542,13.5955],[123.2593,13.5916],[123.2581,13.5859],[123.2526,13.5832],[123.247,13.5867],[123.2458,13.5905],[123.2478,13.5941]]] } },
  { type: 'Feature', id: 'DEMO-FIELD-09', properties: { cluster: 'southeast', crop: 'Corn' }, geometry: { type: 'Polygon', coordinates: [[[123.2229,13.5944],[123.2287,13.5967],[123.234,13.5935],[123.2332,13.5884],[123.2282,13.5857],[123.2225,13.5881],[123.2207,13.5917],[123.2229,13.5944]]] } },
  { type: 'Feature', id: 'DEMO-FIELD-10', properties: { cluster: 'southeast', crop: 'Rice' }, geometry: { type: 'Polygon', coordinates: [[[123.2025,13.6008],[123.2086,13.6032],[123.2142,13.6001],[123.213,13.5942],[123.207,13.5919],[123.2021,13.5948],[123.2004,13.598],[123.2025,13.6008]]] } },
  { type: 'Feature', id: 'DEMO-FIELD-11', properties: { cluster: 'southeast', crop: 'Rice' }, geometry: { type: 'Polygon', coordinates: [[[123.2185,13.6052],[123.2246,13.6064],[123.2302,13.603],[123.2292,13.5975],[123.2237,13.5951],[123.2184,13.5983],[123.2169,13.6021],[123.2185,13.6052]]] } },
  { type: 'Feature', id: 'DEMO-FIELD-12', properties: { cluster: 'southeast', crop: 'Rice' }, geometry: { type: 'Polygon', coordinates: [[[123.2372,13.6041],[123.2433,13.6068],[123.2491,13.6036],[123.2507,13.5981],[123.2455,13.5946],[123.2397,13.5964],[123.236,13.6002],[123.2372,13.6041]]] } },
];

const POST_DISASTER_STATUS = [
  'HEALTHY', 'FAIR', 'FAIR', 'HEALTHY', 'WATCH', 'FAIR', 'HEALTHY', 'FAIR', 'WATCH',
  'HEALTHY', 'FAIR', 'WATCH', 'WATCH', 'WATCH', 'CRITICAL', 'WATCH', 'CRITICAL', 'FAIR', 'WATCH', 'CRITICAL',
];

const POST_DISASTER_SEVERITY = [
  'healthy', 'low', 'moderate', 'healthy', 'significant', 'moderate', 'low', 'moderate', 'significant',
  'healthy', 'low', 'significant', 'moderate', 'significant', 'severe', 'significant', 'severe', 'moderate', 'significant', 'severe',
];

const PRE_DISASTER_STATUS = [
  'HEALTHY', 'HEALTHY', 'HEALTHY', 'HEALTHY', 'HEALTHY', 'FAIR', 'HEALTHY', 'HEALTHY', 'FAIR',
  'HEALTHY', 'HEALTHY', 'FAIR', 'HEALTHY', 'HEALTHY', 'FAIR', 'FAIR', 'FAIR', 'HEALTHY', 'FAIR', 'FAIR',
];

const PRE_DISASTER_SEVERITY = [
  'healthy', 'healthy', 'low', 'healthy', 'low', 'low', 'healthy', 'healthy', 'low',
  'healthy', 'healthy', 'low', 'healthy', 'low', 'moderate', 'low', 'moderate', 'healthy', 'low', 'moderate',
];

export function buildDemoMapFarms(farms = [], satelliteDate = DEMO_EVENT_DATE, singleFarm = null) {
  const sourceFarms = singleFarm ? [singleFarm] : farms;
  const byId = new Map(sourceFarms.map((farm) => [farm.id, farm]));
  const postDisaster = String(satelliteDate || DEMO_EVENT_DATE) >= DEMO_EVENT_DATE;
  const statuses = postDisaster ? POST_DISASTER_STATUS : PRE_DISASTER_STATUS;

  return DEMO_FIELD_FEATURES
    .filter((feature) => !singleFarm || feature.id === singleFarm.id)
    .map((feature, index) => {
      const source = byId.get(feature.id) || {};
      const status = statuses[index];
      return {
        ...source,
        id: feature.id,
        rsbsa_number: source.rsbsa_number || `DEMO-${feature.id}`,
        farmer_name: source.farmer_name || `Demonstration field ${String(index + 1).padStart(2, '0')}`,
        crop_type: source.crop_type || feature.properties.crop,
        area_hectares: source.area_hectares || Number((0.8 + ((index * 0.17) % 1.3)).toFixed(2)),
        polygon: feature.geometry.coordinates,
        status,
        demo_status: status,
        demo_severity: (postDisaster ? POST_DISASTER_SEVERITY : PRE_DISASTER_SEVERITY)[index],
        demo: true,
        data_classification: 'demonstration_only',
        geometry_source: 'manually traced agricultural field pattern',
        latest_ndvi: source.latest_ndvi ?? null,
      };
    });
}
