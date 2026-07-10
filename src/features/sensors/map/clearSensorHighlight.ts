import type { Map } from "maplibre-gl";

import { SENSORS_HIGHLIGHT_LAYER_ID } from "../constants";

import { EMPTY_HIGHLIGHT_FILTER } from "@/shared/constants";

export const clearSensorHighlight = (map: Map) => {
  if (!map.getLayer(SENSORS_HIGHLIGHT_LAYER_ID)) {
    return;
  }

  map.setFilter(SENSORS_HIGHLIGHT_LAYER_ID, EMPTY_HIGHLIGHT_FILTER);
};
