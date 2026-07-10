import type { FilterSpecification } from "maplibre-gl";
import type { Feature } from "geojson";

import { EMPTY_HIGHLIGHT_FILTER } from "../constants";
export const createFeatureHighlightFilter = (
  feature: Feature | null,
): FilterSpecification => {
  if (!feature) {
    return EMPTY_HIGHLIGHT_FILTER;
  }

  const osmId = feature.properties?.osm_id;

  if (osmId !== null && osmId !== undefined) {
    return ["==", ["get", "osm_id"], osmId];
  }

  if (feature.id !== null && feature.id !== undefined) {
    return ["==", ["id"], feature.id];
  }

  return EMPTY_HIGHLIGHT_FILTER;
};
