import type { Map } from "maplibre-gl";

import {
  SENSORS_CORE_LAYER_ID,
  SENSORS_HIGHLIGHT_LAYER_ID,
} from "../constants";

import { addSensorsLayers } from "./addSensorLayers";

import type { LayerGroup } from "@/shared/types";

export const sensorsLayerGroup: LayerGroup = {
  key: "sensors",
  ids: [SENSORS_CORE_LAYER_ID, SENSORS_HIGHLIGHT_LAYER_ID],
  ensure: (map: Map, visible: boolean) => {
    const add = () => {
      if (!map.getLayer(SENSORS_CORE_LAYER_ID)) {
        addSensorsLayers(map, visible);
      }
    };

    if (map.isStyleLoaded() && visible) {
      add();
    } else {
      map.once("style.load", add);
    }
  },
};
