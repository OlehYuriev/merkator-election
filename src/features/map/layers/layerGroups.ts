import type { Map } from "maplibre-gl";

import type { LayerVisibility } from "../components/Map/constants/visibleLayers";
import {
  BUILDINGS_HIGHLIGHT_LAYER_ID,
  BUILDINGS_LAYER_ID,
  BUILDINGS_SOURCE_ID,
  CELL_TOWERS_HIGHLIGHT_LAYER_ID,
  CELL_TOWERS_ICON_LAYER_ID,
  ROADS_CASING_LAYER_ID,
  ROADS_HIGHLIGHT_LAYER_ID,
  ROADS_LAYER_ID,
  ROADS_SOURCE_ID,
  SENSORS_CORE_LAYER_ID,
  SENSORS_HIGHLIGHT_LAYER_ID,
} from "../config";

import { addCellTowersLayers } from "./addCellTowersLayers";
import { addSensorsLayers } from "./addSensorLayers";

type LayerGroup = {
  key: keyof LayerVisibility;
  ids: string[];
  ensure: ((map: maplibregl.Map, visible: boolean) => void) | null;
};

export const LAYER_GROUPS: LayerGroup[] = [
  {
    key: "sensors",
    ids: [SENSORS_CORE_LAYER_ID, SENSORS_HIGHLIGHT_LAYER_ID],
    ensure: (map: Map, visible: boolean) => {
      if (!map.getLayer(SENSORS_CORE_LAYER_ID)) {
        addSensorsLayers(map, visible);
      }
    },
  },
  {
    key: "cellTowers",
    ids: [CELL_TOWERS_ICON_LAYER_ID, CELL_TOWERS_HIGHLIGHT_LAYER_ID],
    ensure: (map: Map, visible: boolean) => {
      if (!map.getLayer(CELL_TOWERS_ICON_LAYER_ID)) {
        addCellTowersLayers(map, visible);
      }
    },
  },
  {
    key: BUILDINGS_SOURCE_ID,
    ids: [BUILDINGS_LAYER_ID, BUILDINGS_HIGHLIGHT_LAYER_ID],
    ensure: null,
  },
  {
    key: ROADS_SOURCE_ID,
    ids: [ROADS_LAYER_ID, ROADS_CASING_LAYER_ID, ROADS_HIGHLIGHT_LAYER_ID],
    ensure: null,
  },
];
