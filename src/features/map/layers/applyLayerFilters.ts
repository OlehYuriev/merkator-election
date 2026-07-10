import type { Map } from "maplibre-gl";

import { createBuildingsFilter, createRoadsFilter } from "../filters";
import {
  BUILDINGS_LAYER_ID,
  ROADS_CASING_LAYER_ID,
  ROADS_LAYER_ID,
} from "../config";

import type { Filters } from "@/shared/types/filters";
import { setLayerFilter } from "@/shared/utils";
import { applySensorsFilter } from "@/features/sensors";
import { applyCellTowersFilter } from "@/features/CellTowers";

export function applyLayerFilters(map: Map, filters: Filters) {
  const buildingsFilter = createBuildingsFilter(filters?.buildings);
  const roadsFilter = createRoadsFilter(filters?.roads);

  setLayerFilter(map, BUILDINGS_LAYER_ID, buildingsFilter);
  setLayerFilter(map, ROADS_LAYER_ID, roadsFilter);
  setLayerFilter(map, ROADS_CASING_LAYER_ID, roadsFilter);

  applySensorsFilter(map, filters?.sensors);
  applyCellTowersFilter(map, filters?.cellTowers);
}
