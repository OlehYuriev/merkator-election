import type { Map } from "maplibre-gl";

import {
  createBuildingsFilter,
  createCellTowersFilter,
  createRoadsFilter,
} from "../../filters";
import {
  BUILDINGS_LAYER_ID,
  CELL_TOWERS_ICON_LAYER_ID,
  CELL_TOWERS_LAYER_ID,
  ROADS_CASING_LAYER_ID,
  ROADS_LAYER_ID,
} from "../../config";

import type { Filters } from "@/shared/types/filters";
import { setLayerFilter } from "@/shared/utils";
import { applySensorsFilter } from "@/features/sensors";

export function applyLayerFilters(map: Map, filters: Filters) {
  const buildingsFilter = createBuildingsFilter(filters?.buildings);
  const roadsFilter = createRoadsFilter(filters?.roads);
  const cellTowersFilter = createCellTowersFilter(filters?.cellTowers);

  setLayerFilter(map, BUILDINGS_LAYER_ID, buildingsFilter);
  setLayerFilter(map, ROADS_LAYER_ID, roadsFilter);
  setLayerFilter(map, ROADS_CASING_LAYER_ID, roadsFilter);
  setLayerFilter(map, CELL_TOWERS_LAYER_ID, cellTowersFilter);
  setLayerFilter(map, CELL_TOWERS_ICON_LAYER_ID, cellTowersFilter);
  applySensorsFilter(map, filters?.sensors);
}
