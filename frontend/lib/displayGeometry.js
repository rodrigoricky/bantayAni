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
  const floodMultiPolygons = floodEnabled
    ? (floodData?.features || []).map((feature) => asMultiPolygon(feature.geometry)).filter(Boolean)
    : [];
  const occupiedFarmAreas = [];

  return {
    ...farmData,
    features: farmData.features.flatMap((feature) => {
      const farmMultiPolygon = asMultiPolygon(feature.geometry);
      if (!farmMultiPolygon) return [];

      try {
        let clipped = farmMultiPolygon;
        let floodOverlap = false;
        let farmOverlap = false;

        // Flood is drawn independently and takes visual priority.
        floodMultiPolygons.forEach((floodMultiPolygon) => {
          if (!clipped.length) return;
          const overlap = intersection(farmMultiPolygon, floodMultiPolygon);
          if (overlap.length) {
            floodOverlap = true;
            clipped = difference(clipped, floodMultiPolygon);
          }
        });

        // Keep each displayed farm parcel independent from earlier parcels.
        occupiedFarmAreas.forEach((occupiedArea) => {
          if (!clipped.length) return;
          const overlap = intersection(clipped, occupiedArea);
          if (overlap.length) {
            farmOverlap = true;
            clipped = difference(clipped, occupiedArea);
          }
        });

        const displayGeometry = fromMultiPolygon(clipped, feature.geometry);

        // A fully inundated farm is intentionally absent from the farm fill:
        // the flood source owns that visual area and remains independently
        // inspectable as the blue inundation layer.
        if (!displayGeometry) return [];
        occupiedFarmAreas.push(asMultiPolygon(displayGeometry));

        return [{
          ...feature,
          geometry: displayGeometry,
          properties: {
            ...feature.properties,
            flood_overlap: floodOverlap,
            farm_overlap: farmOverlap,
            visualization_clipped: floodOverlap || farmOverlap,
          },
        }];
      } catch (error) {
        console.warn('BantayAni visualization clipping skipped', { id: feature.id, message: error?.message });
        return [feature];
      }
    }),
  };
}
