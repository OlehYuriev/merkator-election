import type { Map, Point, PointLike } from "maplibre-gl";
export const getFeatureAtPoint = (
  map: Map,
  point: Point,
  layerId: string,
  tolerancePx: number = 0,
) => {
  if (!map.getLayer(layerId)) {
    return null;
  }

  const queryGeometry: PointLike | [PointLike, PointLike] =
    tolerancePx > 0
      ? [
          [point.x - tolerancePx, point.y - tolerancePx],
          [point.x + tolerancePx, point.y + tolerancePx],
        ]
      : point;

  return (
    map.queryRenderedFeatures(queryGeometry, {
      layers: [layerId],
    })?.[0] ?? null
  );
};
