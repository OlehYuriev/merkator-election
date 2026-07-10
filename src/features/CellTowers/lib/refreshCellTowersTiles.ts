import type { Map } from "maplibre-gl";

import { CELL_TOWERS_SOURCE_ID, CELL_TOWERS_SOURCE_URL } from "../constants";

import { refreshVectorTiles } from "@/shared/utils";

export function refreshCellTowersTiles(map: Map | null) {
  if (!map) return;
  refreshVectorTiles(map, CELL_TOWERS_SOURCE_ID, CELL_TOWERS_SOURCE_URL);
}
