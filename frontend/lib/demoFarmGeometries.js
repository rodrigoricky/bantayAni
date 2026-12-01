// Frontend-only demonstration parcels traced from the agricultural field
// patterns south and southeast of Naga City. These are not cadastral records.
// Coordinates are GeoJSON order: [longitude, latitude].

export const DEMO_EVENT_DATE = '2024-10-25';

export const DEMO_FIELD_FEATURES = [
  { type: 'Feature', id: 'BUK-001', properties: { cluster: 'southwest', crop: 'Rice' }, geometry: { type: 'Polygon', coordinates: [[[123.1712,13.5852],[123.1726,13.5864],[123.1754,13.5861],[123.1768,13.5848],[123.1752,13.5833],[123.1728,13.5835],[123.171,13.5842],[123.1712,13.5852]]] } },
  { type: 'Feature', id: 'BUK-002', properties: { cluster: 'southwest', crop: 'Rice' }, geometry: { type: 'Polygon', coordinates: [[[123.185,13.5878],[123.1865,13.589],[123.1892,13.5887],[123.1905,13.5871],[123.189,13.5858],[123.1868,13.5859],[123.1848,13.5868],[123.185,13.5878]]] } },
  { type: 'Feature', id: 'BUK-003', properties: { cluster: 'southwest', crop: 'Corn' }, geometry: { type: 'Polygon', coordinates: [[[123.1617,13.5734],[123.1633,13.5745],[123.1657,13.5741],[123.167,13.5728],[123.1659,13.5711],[123.1636,13.5708],[123.1615,13.572],[123.1617,13.5734]]] } },
  { type: 'Feature', id: 'BUK-004', properties: { cluster: 'southwest', crop: 'Rice' }, geometry: { type: 'Polygon', coordinates: [[[123.1792,13.5702],[123.1811,13.5712],[123.1838,13.5708],[123.1851,13.5695],[123.184,13.568],[123.1817,13.5677],[123.1795,13.5686],[123.1792,13.5702]]] } },
  { type: 'Feature', id: 'DEMO-FIELD-05', properties: { cluster: 'southwest', crop: 'Rice' }, geometry: { type: 'Polygon', coordinates: [[[123.1988,13.575],[123.2008,13.576],[123.2034,13.5755],[123.205,13.5741],[123.2038,13.5725],[123.2013,13.5723],[123.1991,13.5733],[123.1988,13.575]]] } },
  { type: 'Feature', id: 'DEMO-FIELD-06', properties: { cluster: 'southwest', crop: 'Corn' }, geometry: { type: 'Polygon', coordinates: [[[123.2143,13.577],[123.2162,13.578],[123.2187,13.5774],[123.2201,13.576],[123.2188,13.5746],[123.2163,13.5744],[123.2144,13.5752],[123.2143,13.577]]] } },
  { type: 'Feature', id: 'DEMO-FIELD-07', properties: { cluster: 'southeast', crop: 'Rice' }, geometry: { type: 'Polygon', coordinates: [[[123.2312,13.5891],[123.2332,13.5901],[123.2358,13.5897],[123.2372,13.5883],[123.2361,13.5867],[123.2338,13.5865],[123.2315,13.5873],[123.2312,13.5891]]] } },
  { type: 'Feature', id: 'DEMO-FIELD-08', properties: { cluster: 'southeast', crop: 'Rice' }, geometry: { type: 'Polygon', coordinates: [[[123.249,13.5926],[123.2508,13.5935],[123.2532,13.5931],[123.2545,13.5917],[123.2531,13.5903],[123.2509,13.5901],[123.2491,13.5911],[123.249,13.5926]]] } },
  { type: 'Feature', id: 'DEMO-FIELD-09', properties: { cluster: 'southeast', crop: 'Corn' }, geometry: { type: 'Polygon', coordinates: [[[123.224,13.5928],[123.2257,13.5938],[123.228,13.5934],[123.2292,13.5921],[123.2281,13.5906],[123.2258,13.5904],[123.224,13.5914],[123.224,13.5928]]] } },
  { type: 'Feature', id: 'DEMO-FIELD-10', properties: { cluster: 'southeast', crop: 'Rice' }, geometry: { type: 'Polygon', coordinates: [[[123.2042,13.5991],[123.2061,13.6001],[123.2086,13.5997],[123.2098,13.5983],[123.2085,13.5969],[123.2063,13.5967],[123.2042,13.5977],[123.2042,13.5991]]] } },
  { type: 'Feature', id: 'DEMO-FIELD-11', properties: { cluster: 'southeast', crop: 'Rice' }, geometry: { type: 'Polygon', coordinates: [[[123.22,13.6037],[123.2219,13.6047],[123.2244,13.6043],[123.2257,13.6029],[123.2245,13.6015],[123.2222,13.6013],[123.2201,13.6022],[123.22,13.6037]]] } },
  { type: 'Feature', id: 'DEMO-FIELD-12', properties: { cluster: 'southeast', crop: 'Rice' }, geometry: { type: 'Polygon', coordinates: [[[123.2392,13.6026],[123.2411,13.6036],[123.2436,13.6032],[123.2449,13.6018],[123.2436,13.6003],[123.2414,13.6001],[123.2393,13.6011],[123.2392,13.6026]]] } },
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
