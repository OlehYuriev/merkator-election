import type { Map } from "maplibre-gl";

import { CELL_TOWERS_HIGHLIGHT_LAYER_ID } from "../constants";

import { EMPTY_HIGHLIGHT_FILTER } from "@/shared/constants";

export const clearCellTowersHighlight = (map: Map) => {
  if (!map.getLayer(CELL_TOWERS_HIGHLIGHT_LAYER_ID)) {
    return;
  }

  map.setFilter(CELL_TOWERS_HIGHLIGHT_LAYER_ID, EMPTY_HIGHLIGHT_FILTER);
};
