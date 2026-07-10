import type { Map } from "maplibre-gl";

import { SENSORS_SOURCE_ID, SENSORS_SOURCE_URL } from "../constants";

import { refreshVectorTiles } from "@/shared/utils";

export const refreshSensorsTiles = (map: Map | null) => {
  if (!map) return;
  refreshVectorTiles(map, SENSORS_SOURCE_ID, SENSORS_SOURCE_URL);
};
