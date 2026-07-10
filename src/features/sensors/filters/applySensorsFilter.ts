import type { Map } from "maplibre-gl";

import { SENSORS_CORE_LAYER_ID, SENSORS_SOURCE_ID } from "../constants";

import { createSensorsFilter } from "./createSensorsFilter";

import { setLayerFilter } from "@/shared/utils";
import type { Sensors } from "@/shared/types";

export function applySensorsFilter(map: Map, filter: Sensors) {
  const sensorsFilter = createSensorsFilter(filter);
  setLayerFilter(map, SENSORS_SOURCE_ID, sensorsFilter);
  setLayerFilter(map, SENSORS_CORE_LAYER_ID, sensorsFilter);
}
