import type { LayerSpecification, Map } from "maplibre-gl";

import {
  CELL_TOWERS_HIGHLIGHT_LAYER_ID,
  CELL_TOWERS_ICON_LAYER_ID,
} from "../constants";

import { loadCellTowerIcons } from "./loadCellTowerIcons";

import { EMPTY_HIGHLIGHT_FILTER } from "@/shared/constants";

const cellTowerLayout: LayerSpecification["layout"] = {
  "icon-size": [
    "interpolate",
    ["exponential", 1.5],
    ["zoom"],
    10,
    0.05,
    15,
    0.075,
    20,
    0.12,
  ],

  "icon-offset": [
    "interpolate",
    ["exponential", 1.5],
    ["zoom"],
    10,
    ["literal", [0, 10]],
    15,
    ["literal", [0, 60]],
    20,
    ["literal", [0, 100]],
  ],

  "icon-allow-overlap": true,
  "icon-anchor": "bottom",
};

const MIN_ZOOM = 13;

export const addCellTowersLayers = async (map: Map, visible: boolean) => {
  await loadCellTowerIcons(map);
  map.addLayer({
    id: CELL_TOWERS_ICON_LAYER_ID,
    type: "symbol",
    source: "cell_towers",
    "source-layer": "cell_towers_view",
    minzoom: MIN_ZOOM,
    layout: {
      // if ups - true then green icon, otherwise blue
      "icon-image": [
        "case",
        [
          "any",
          ["==", ["get", "ups"], true],
          ["==", ["get", "ups"], "true"],
          ["==", ["get", "ups"], 1],
        ],
        "vishka_green",
        "vishka_blue",
      ],

      ...cellTowerLayout,
    },
  });
  map.addLayer({
    id: CELL_TOWERS_HIGHLIGHT_LAYER_ID,
    type: "symbol",
    source: "cell_towers",
    minzoom: MIN_ZOOM,
    "source-layer": "cell_towers_view",
    layout: {
      // if ups - true then green icon, otherwise blue
      "icon-image": "vishka_yellow",
      ...cellTowerLayout,
    },
  });

  if (map.getLayer(CELL_TOWERS_HIGHLIGHT_LAYER_ID)) {
    map.setFilter(CELL_TOWERS_HIGHLIGHT_LAYER_ID, EMPTY_HIGHLIGHT_FILTER);
  }
  const v = visible ? "visible" : "none";

  map.setLayoutProperty(CELL_TOWERS_ICON_LAYER_ID, "visibility", v);
  map.setLayoutProperty(CELL_TOWERS_HIGHLIGHT_LAYER_ID, "visibility", v);
};
