import type { Map } from "maplibre-gl";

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
} from "../config";

import { addCellTowersLayers } from "./addCellTowersLayers";

import { sensorsLayerGroup } from "@/features/sensors";
import type { LayerGroup } from "@/shared/types";

const sensorVisible = true;
export const LAYER_GROUPS: LayerGroup[] = [
  ...(sensorVisible ? [sensorsLayerGroup] : []),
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
