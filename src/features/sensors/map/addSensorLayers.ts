import type { ExpressionSpecification, Map } from "maplibre-gl";

import {
  SENSORS_CORE_LAYER_ID,
  SENSORS_HIGHLIGHT_LAYER_ID,
  SENSORS_SOURCE_ID,
  STREET_LIGHT_BLUE,
  STREET_LIGHT_GREEN,
  STREET_LIGHT_READ,
  STREET_LIGHT_YELLOW,
} from "../constants";

import { loadSensorIcons } from "./loadSensorIcons";

type SensorLayoutConfig = {
  minZoom: number;
  source: string;
  "source-layer": string;
  "icon-size": ExpressionSpecification;
  "icon-offset": ExpressionSpecification;
  "icon-anchor":
    | "bottom"
    | "center"
    | "left"
    | "right"
    | "top"
    | "top-left"
    | "top-right"
    | "bottom-left"
    | "bottom-right";
};
const configSensors: SensorLayoutConfig = {
  minZoom: 14,
  source: SENSORS_SOURCE_ID,
  "source-layer": "sensors_v",
  "icon-size": [
    "interpolate",
    ["exponential", 1.2],
    ["zoom"],
    13,
    0.01,
    14,
    0.02,
    15,
    0.03,
    16,
    0.05,
    17,
    0.1,
    18,
    0.13,
    19,
    0.17,
    20,
    0.22,
  ],

  "icon-offset": [
    "interpolate",
    ["exponential", 1.5],
    ["zoom"],
    10,
    ["literal", [0, 10]],
    15,
    ["literal", [0, 10]],
    20,
    ["literal", [0, 100]],
  ],

  "icon-anchor": "bottom",
};

export async function addSensorsLayers(map: Map, visible: boolean) {
  if (!map.getSource(SENSORS_SOURCE_ID)) {
    map.addSource(SENSORS_SOURCE_ID, {
      type: "vector",
      url: "http://100.96.69.118:3000/sensors_v",
    });
  }

  await loadSensorIcons(map);
  if (!map.getLayer(SENSORS_CORE_LAYER_ID)) {
    map.addLayer({
      id: SENSORS_CORE_LAYER_ID,
      type: "symbol",
      source: configSensors.source,
      "source-layer": configSensors["source-layer"],
      minzoom: configSensors.minZoom,

      layout: {
        "icon-image": [
          "case",

          ["all", ["==", ["get", "status"], true], ["<", ["get", "lux"], 50]],
          STREET_LIGHT_READ,

          ["==", ["get", "status"], true],
          STREET_LIGHT_GREEN,

          STREET_LIGHT_BLUE,
        ],
        "icon-size": configSensors["icon-size"],
        "icon-offset": configSensors["icon-offset"],
        "icon-anchor": configSensors["icon-anchor"],
        "icon-allow-overlap": true,
      },
    });
  }
  if (!map.getLayer(SENSORS_HIGHLIGHT_LAYER_ID)) {
    map.addLayer({
      id: SENSORS_HIGHLIGHT_LAYER_ID,
      type: "symbol",

      source: configSensors.source,
      "source-layer": configSensors["source-layer"],
      minzoom: configSensors.minZoom,
      filter: ["==", ["get", "id"], -1],

      layout: {
        "icon-image": STREET_LIGHT_YELLOW,

        "icon-size": configSensors["icon-size"],
        "icon-offset": configSensors["icon-offset"],
        "icon-anchor": configSensors["icon-anchor"],
        "icon-allow-overlap": true,
      },
    });
  }

  const v = visible ? "visible" : "none";

  map.setLayoutProperty(SENSORS_CORE_LAYER_ID, "visibility", v);
  map.setLayoutProperty(SENSORS_HIGHLIGHT_LAYER_ID, "visibility", v);
}
