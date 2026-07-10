import type { Map, Point } from "maplibre-gl";

import { SENSORS_CORE_LAYER_ID } from "../constants";

import { getFeatureAtPoint } from "@/shared/utils";

export const getSensorFeatureAtPoint = (map: Map, point: Point) => {
  return getFeatureAtPoint(map, point, SENSORS_CORE_LAYER_ID);
};
