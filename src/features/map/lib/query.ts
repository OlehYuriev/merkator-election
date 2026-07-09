import type { Map, Point } from "maplibre-gl";

import {
  BUILDINGS_LAYER_ID,
  CELL_TOWER_CLICK_TOLERANCE_PX,
  ROAD_CLICK_TOLERANCE_PX,
  ROADS_LAYER_ID,
  SENSORS_CORE_LAYER_ID,
} from "../config";

import { getFeatureAtPoint } from "@/shared/utils";

export const getBuildingFeatureAtPoint = (map: Map, point: Point) => {
  return getFeatureAtPoint(map, point, BUILDINGS_LAYER_ID);
};
export const getRoadFeatureAtPoint = (map: Map, point: Point) => {
  return getFeatureAtPoint(map, point, ROADS_LAYER_ID, ROAD_CLICK_TOLERANCE_PX);
};

export const getCellTowerFeatureAtPoint = (map: Map, point: Point) => {
  return getFeatureAtPoint(
    map,
    point,
    "cell-towers-icon",
    CELL_TOWER_CLICK_TOLERANCE_PX,
  );
};

export const getSensorFeatureAtPoint = (map: Map, point: Point) => {
  return getFeatureAtPoint(map, point, SENSORS_CORE_LAYER_ID);
};
