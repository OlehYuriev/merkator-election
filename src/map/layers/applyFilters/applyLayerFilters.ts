import type { Map } from "maplibre-gl";

import { setLayerFilter } from "../../lib/layer";

import {
  BUILDINGS_LAYER_ID,
  CELL_TOWERS_ICON_LAYER_ID,
  CELL_TOWERS_LAYER_ID,
  ROADS_CASING_LAYER_ID,
  ROADS_LAYER_ID,
  SENSORS_CORE_LAYER_ID,
  SENSORS_SOURCE_ID,
} from "@/map/config";
import {
  createBuildingsFilter,
  createCellTowersFilter,
  createRoadsFilter,
} from "@/map/filters";
import type { Filters } from "@/types/filters";
import { createSensorsFilter } from "@/map/filters/sensors";

export function applyLayerFilters(map: Map, filters: Filters) {
  const buildingsFilter = createBuildingsFilter(filters?.buildings);
  const roadsFilter = createRoadsFilter(filters?.roads);
  const cellTowersFilter = createCellTowersFilter(filters?.cellTowers);
  const sensorsFilter = createSensorsFilter(filters?.sensors);

  setLayerFilter(map, BUILDINGS_LAYER_ID, buildingsFilter);
  setLayerFilter(map, ROADS_LAYER_ID, roadsFilter);
  setLayerFilter(map, ROADS_CASING_LAYER_ID, roadsFilter);
  setLayerFilter(map, CELL_TOWERS_LAYER_ID, cellTowersFilter);
  setLayerFilter(map, CELL_TOWERS_ICON_LAYER_ID, cellTowersFilter);

  setLayerFilter(map, SENSORS_SOURCE_ID, sensorsFilter);
  setLayerFilter(map, SENSORS_CORE_LAYER_ID, sensorsFilter);
}
