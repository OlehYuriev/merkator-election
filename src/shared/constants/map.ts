import type { FilterSpecification } from "maplibre-gl";

export const EMPTY_HIGHLIGHT_FILTER: FilterSpecification = [
  "==",
  ["get", "osm_id"],
  "",
];
