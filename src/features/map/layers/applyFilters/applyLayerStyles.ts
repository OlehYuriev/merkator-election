import type { Map } from "maplibre-gl";

import {
  BUILDINGS_LAYER_ID,
  CELL_TOWERS_LAYER_ID,
  ROADS_LAYER_ID,
} from "../../config";
import {
  createBuildingsColorExpression,
  createRoadsColorExpression,
  isTruthyExpression,
} from "../../expressions";
//1

export const applyLayerStyles = (map: Map) => {
  if (map.getLayer(BUILDINGS_LAYER_ID)) {
    map.setPaintProperty(
      BUILDINGS_LAYER_ID,
      "fill-extrusion-color",
      createBuildingsColorExpression(),
    );

    map.setPaintProperty(BUILDINGS_LAYER_ID, "fill-extrusion-opacity", 0.88);
  }

  if (map.getLayer(ROADS_LAYER_ID)) {
    map.setPaintProperty(
      ROADS_LAYER_ID,
      "line-color",
      createRoadsColorExpression(),
    );

    map.setPaintProperty(ROADS_LAYER_ID, "line-opacity", 0.65);
  }

  if (map.getLayer(CELL_TOWERS_LAYER_ID)) {
    // map.setPaintProperty(
    //     CELL_TOWERS_LAYER_ID,
    //     'fill-extrusion-height',
    //     [
    //         'to-number',
    //         ['get', 'height_m'],
    //         20
    //     ]
    // );

    map.setPaintProperty(CELL_TOWERS_LAYER_ID, "fill-extrusion-base", 0);

    map.setPaintProperty(CELL_TOWERS_LAYER_ID, "fill-extrusion-color", [
      "case",
      isTruthyExpression("ups"),
      "#22c55e",
      "#2563eb",
    ]);

    map.setPaintProperty(CELL_TOWERS_LAYER_ID, "fill-extrusion-opacity", 0.9);
  }
};
