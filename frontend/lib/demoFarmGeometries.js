// Frontend-only demonstration parcels traced from the agricultural field
// patterns south and southeast of Naga City. These are not cadastral records.
// Coordinates are GeoJSON order: [longitude, latitude].

export const DEMO_EVENT_DATE = '2024-10-25';

export const DEMO_FIELD_FEATURES = [
  { type: 'Feature', id: 'BUK-001', properties: { cluster: 'southwest', crop: 'Rice' }, geometry: { type: 'Polygon', coordinates: [[[123.1402588,13.588929],[123.1488419,13.5914318],[123.156395,13.5885952],[123.1550217,13.5795848],[123.1474686,13.576915],[123.1412888,13.580586],[123.1402588,13.588929]]] } },
  { type: 'Feature', id: 'BUK-002', properties: { cluster: 'southwest', crop: 'Rice' }, geometry: { type: 'Polygon', coordinates: [[[123.1570816,13.5919323],[123.1658363,13.5932672],[123.1735611,13.5895964],[123.1715012,13.5809197],[123.1639481,13.5785837],[123.1574249,13.5822546],[123.1570816,13.5919323]]] } },
  { type: 'Feature', id: 'BUK-003', properties: { cluster: 'southwest', crop: 'Rice' }, geometry: { type: 'Polygon', coordinates: [[[123.1742477,13.5892627],[123.1823158,13.5920992],[123.1893539,13.588929],[123.1874657,13.5795848],[123.1805992,13.5760807],[123.1739044,13.5802523],[123.1742477,13.5892627]]] } },
  { type: 'Feature', id: 'BUK-004', properties: { cluster: 'southwest', crop: 'Corn' }, geometry: { type: 'Polygon', coordinates: [[[123.1454086,13.5759138],[123.1533051,13.5780831],[123.1610298,13.5742452],[123.1596565,13.5649005],[123.1526184,13.5618967],[123.1460953,13.5667361],[123.1454086,13.5759138]]] } },
  { type: 'Feature', id: 'DEMO-FIELD-05', properties: { cluster: 'southwest', crop: 'Rice' }, geometry: { type: 'Polygon', coordinates: [[[123.1620598,13.5764144],[123.1702995,13.5785837],[123.1778526,13.5747458],[123.1757927,13.565568],[123.1687546,13.562898],[123.1618881,13.5672367],[123.1620598,13.5764144]]] } },
  { type: 'Feature', id: 'DEMO-FIELD-06', properties: { cluster: 'southwest', crop: 'Corn' }, geometry: { type: 'Polygon', coordinates: [[[123.1785393,13.5759138],[123.1866074,13.5780831],[123.1941605,13.5737446],[123.1919289,13.5643999],[123.1845474,13.5613961],[123.1780243,13.5664023],[123.1785393,13.5759138]]] } },
  { type: 'Feature', id: 'DEMO-FIELD-07', properties: { cluster: 'southwest', crop: 'Rice' }, geometry: { type: 'Polygon', coordinates: [[[123.1385422,13.5622305],[123.1464386,13.5647336],[123.1546783,13.560228],[123.1531334,13.5512165],[123.1467819,13.5470444],[123.1399155,13.5522178],[123.1385422,13.5622305]]] } },
  { type: 'Feature', id: 'DEMO-FIELD-08', properties: { cluster: 'southwest', crop: 'Rice' }, geometry: { type: 'Polygon', coordinates: [[[123.1557083,13.562898],[123.1636047,13.5647336],[123.1715012,13.5607286],[123.1697845,13.5510496],[123.1630898,13.5465438],[123.1562233,13.5522178],[123.1557083,13.562898]]] } },
  { type: 'Feature', id: 'DEMO-FIELD-09', properties: { cluster: 'southwest', crop: 'Corn' }, geometry: { type: 'Polygon', coordinates: [[[123.1725311,13.5608955],[123.1805992,13.5640661],[123.188839,13.5598942],[123.1874657,13.5503821],[123.1816292,13.5440405],[123.1733894,13.5498814],[123.1725311,13.5608955]]] } },
  { type: 'Feature', id: 'DEMO-FIELD-10', properties: { cluster: 'southeast', crop: 'Rice' }, geometry: { type: 'Polygon', coordinates: [[[123.1957054,13.6022771],[123.2039452,13.6049466],[123.2116699,13.6011091],[123.2102966,13.5924329],[123.2034302,13.5892627],[123.1963921,13.5942683],[123.1957054,13.6022771]]] } },
  { type: 'Feature', id: 'DEMO-FIELD-11', properties: { cluster: 'southeast', crop: 'Rice' }, geometry: { type: 'Polygon', coordinates: [[[123.2128716,13.6031113],[123.2216263,13.6054471],[123.2288361,13.6009423],[123.2274628,13.5919323],[123.220253,13.588929],[123.2133865,13.5944351],[123.2128716,13.6031113]]] } },
  { type: 'Feature', id: 'DEMO-FIELD-12', properties: { cluster: 'southeast', crop: 'Corn' }, geometry: { type: 'Polygon', coordinates: [[[123.230381,13.6042792],[123.2389641,13.6064482],[123.2466888,13.6021102],[123.2453156,13.593434],[123.2387924,13.5900969],[123.2312393,13.5949357],[123.230381,13.6042792]]] } },
  { type: 'Feature', id: 'DEMO-FIELD-13', properties: { cluster: 'southeast', crop: 'Rice' }, geometry: { type: 'Polygon', coordinates: [[[123.2480621,13.6004417],[123.2564735,13.6024439],[123.2640266,13.597939],[123.2624817,13.5892627],[123.2551003,13.5857587],[123.2485771,13.5909312],[123.2480621,13.6004417]]] } },
  { type: 'Feature', id: 'DEMO-FIELD-14', properties: { cluster: 'southeast', crop: 'Rice' }, geometry: { type: 'Polygon', coordinates: [[[123.1950188,13.5880947],[123.2027435,13.5902638],[123.2104683,13.5859255],[123.20858,13.5774156],[123.2015419,13.574412],[123.1948471,13.5800854],[123.1950188,13.5880947]]] } },
  { type: 'Feature', id: 'DEMO-FIELD-15', properties: { cluster: 'southeast', crop: 'Rice' }, geometry: { type: 'Polygon', coordinates: [[[123.2116699,13.5875941],[123.219738,13.5900969],[123.2271194,13.5860924],[123.2252312,13.576915],[123.2183647,13.5740783],[123.2120132,13.579418],[123.2116699,13.5875941]]] } },
  { type: 'Feature', id: 'DEMO-FIELD-16', properties: { cluster: 'southeast', crop: 'Corn' }, geometry: { type: 'Polygon', coordinates: [[[123.2284927,13.5869267],[123.2363892,13.5892627],[123.2439423,13.5847575],[123.2423973,13.5755801],[123.2357025,13.5725765],[123.2288361,13.5775825],[123.2284927,13.5869267]]] } },
  { type: 'Feature', id: 'DEMO-FIELD-17', properties: { cluster: 'southeast', crop: 'Rice' }, geometry: { type: 'Polygon', coordinates: [[[123.2458305,13.5844238],[123.2535553,13.5869267],[123.2609367,13.5827552],[123.2592201,13.5740783],[123.252697,13.570741],[123.2460022,13.5759138],[123.2458305,13.5844238]]] } },
  { type: 'Feature', id: 'DEMO-FIELD-18', properties: { cluster: 'southeast', crop: 'Rice' }, geometry: { type: 'Polygon', coordinates: [[[123.1958771,13.5700735],[123.2037735,13.5727434],[123.2116699,13.5684048],[123.20961,13.5593936],[123.2029152,13.5558892],[123.1963921,13.5613961],[123.1958771,13.5700735]]] } },
  { type: 'Feature', id: 'DEMO-FIELD-19', properties: { cluster: 'southeast', crop: 'Corn' }, geometry: { type: 'Polygon', coordinates: [[[123.2130432,13.5697397],[123.221283,13.5724096],[123.2288361,13.5679042],[123.2267761,13.5587261],[123.220253,13.5550548],[123.2132149,13.5607286],[123.2130432,13.5697397]]] } },
  { type: 'Feature', id: 'DEMO-FIELD-20', properties: { cluster: 'southeast', crop: 'Rice' }, geometry: { type: 'Polygon', coordinates: [[[123.2302094,13.5687385],[123.2382774,13.5715753],[123.2465172,13.5669029],[123.2446289,13.557558],[123.2382774,13.5538866],[123.2307243,13.5597274],[123.2302094,13.5687385]]] } },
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
