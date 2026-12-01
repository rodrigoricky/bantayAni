import polygonClipping from 'polygon-clipping';

const { difference, intersection } = polygonClipping;

function asMultiPolygon(geometry) {
  if (!geometry) return null;
  if (geometry.type === 'Polygon') return [geometry.coordinates];
  if (geometry.type === 'MultiPolygon') return geometry.coordinates;
  return null;
}

function fromMultiPolygon(coordinates, fallback) {
  if (!coordinates?.length) return null;
  if (coordinates.length === 1 && fallback?.type === 'Polygon') {
    return { type: 'Polygon', coordinates: coordinates[0] };
  }
  return { type: 'MultiPolygon', coordinates };
}

/**
 * Clips only the visualization geometry. The original farm records and their
 * geometries remain unchanged in the application data and API responses.
 */
export function clipFarmVisualization(farmData, floodData, floodEnabled) {
  if (!floodEnabled) return farmData;

  const floodGeometry = floodData?.features?.[0]?.geometry;
  const floodMultiPolygon = asMultiPolygon(floodGeometry);
  if (!floodMultiPolygon) return farmData;

  return {
    ...farmData,
    features: farmData.features.flatMap((feature) => {
      const farmMultiPolygon = asMultiPolygon(feature.geometry);
      if (!farmMultiPolygon) return [];

      try {
        const overlap = intersection(farmMultiPolygon, floodMultiPolygon);
        const clipped = overlap.length ? difference(farmMultiPolygon, floodMultiPolygon) : farmMultiPolygon;
        const displayGeometry = fromMultiPolygon(clipped, feature.geometry);

        // A fully inundated farm is intentionally absent from the farm fill:
        // the flood source owns that visual area and remains independently
        // inspectable as the blue inundation layer.
        if (!displayGeometry) return [];

        return [{
          ...feature,
          geometry: displayGeometry,
          properties: {
            ...feature.properties,
            flood_overlap: overlap.length > 0,
            visualization_clipped: overlap.length > 0,
          },
        }];
      } catch (error) {
        console.warn('BantayAni visualization clipping skipped', { id: feature.id, message: error?.message });
        return [feature];
      }
    }),
  };
}
