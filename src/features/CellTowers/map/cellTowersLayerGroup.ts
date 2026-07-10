import type { Map } from "maplibre-gl";

import {
  CELL_TOWERS_HIGHLIGHT_LAYER_ID,
  CELL_TOWERS_ICON_LAYER_ID,
} from "../constants";

import { addCellTowersLayers } from "./addCellTowersLayers";

import type { LayerGroup } from "@/shared/types";

export const cellTowersLayerGroup: LayerGroup = {
  key: "cellTowers",
  ids: [CELL_TOWERS_ICON_LAYER_ID, CELL_TOWERS_HIGHLIGHT_LAYER_ID],
  ensure: (map: Map, visible: boolean) => {
    if (!map.getLayer(CELL_TOWERS_ICON_LAYER_ID)) {
      addCellTowersLayers(map, visible);
    }
  },
};
