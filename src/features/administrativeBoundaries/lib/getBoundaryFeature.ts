import type { Map, PointLike } from "maplibre-gl";

import { BOUNDARY_FILL } from "../constants";
export function getBoundaryFeature(map: Map, point: PointLike) {
  return map
    .queryRenderedFeatures(point)
    .find((feature) => feature.layer.id.startsWith(BOUNDARY_FILL));
}
