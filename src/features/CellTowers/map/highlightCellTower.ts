import type { Map } from "maplibre-gl";

import { CELL_TOWERS_HIGHLIGHT_LAYER_ID } from "../constants";

import type { MapFeature } from "@/shared/types";
import { createFeatureHighlightFilter } from "@/shared/map";

type HighlightProps = {
  feature: MapFeature;
  map: Map;
};

export const highlightCellTower = ({ feature, map }: HighlightProps) => {
  if (map.getLayer(CELL_TOWERS_HIGHLIGHT_LAYER_ID)) {
    map.setFilter(
      CELL_TOWERS_HIGHLIGHT_LAYER_ID,
      createFeatureHighlightFilter(feature),
    );
  }
};
