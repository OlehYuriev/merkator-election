import type { Map } from "maplibre-gl";

import { SENSORS_HIGHLIGHT_LAYER_ID } from "../constants";

import type { MapFeature } from "@/shared/types";

type HighlightProps = {
  feature: MapFeature;
  map: Map;
};
export const highlightSensor = ({ feature, map }: HighlightProps) => {
  if (map.getLayer(SENSORS_HIGHLIGHT_LAYER_ID)) {
    map.setFilter(SENSORS_HIGHLIGHT_LAYER_ID, [
      "==",
      ["get", "id"],
      feature?.properties?.id,
    ]);
  }
};
