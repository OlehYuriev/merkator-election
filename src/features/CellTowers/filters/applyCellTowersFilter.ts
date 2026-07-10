import type { Map } from "maplibre-gl";

import { CELL_TOWERS_ICON_LAYER_ID, CELL_TOWERS_LAYER_ID } from "../constants";

import { createCellTowersFilter } from "./createCellTowersFilter";

import { setLayerFilter } from "@/shared/utils";
import type { CellTowers } from "@/shared/types";

export function applyCellTowersFilter(map: Map, filter: CellTowers) {
  const cellTowersFilter = createCellTowersFilter(filter);
  setLayerFilter(map, CELL_TOWERS_LAYER_ID, cellTowersFilter);
  setLayerFilter(map, CELL_TOWERS_ICON_LAYER_ID, cellTowersFilter);
}
