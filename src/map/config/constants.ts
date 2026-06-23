import type { FilterSpecification } from "maplibre-gl";

export const ROAD_CLICK_TOLERANCE_PX = 8;
export const CELL_TOWER_CLICK_TOLERANCE_PX = -8;
export const MAP_SERVER_URL = "http://localhost:5757";
export const EMPTY_HIGHLIGHT_FILTER: FilterSpecification = [
  "==",
  ["get", "osm_id"],
  "",
];
