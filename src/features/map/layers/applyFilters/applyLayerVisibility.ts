import type { Map } from "maplibre-gl";

import type { LayerVisibility } from "../../components/Map/constants/visibleLayers";
import {
  BUILDINGS_HIGHLIGHT_LAYER_ID,
  BUILDINGS_LAYER_ID,
  CELL_TOWERS_HIGHLIGHT_LAYER_ID,
  CELL_TOWERS_ICON_LAYER_ID,
  CELL_TOWERS_LAYER_ID,
  ROADS_CASING_LAYER_ID,
  ROADS_HIGHLIGHT_LAYER_ID,
  ROADS_LAYER_ID,
  SENSORS_CORE_LAYER_ID,
  SENSORS_HIGHLIGHT_LAYER_ID,
} from "../../config";
import { setLayerVisibility } from "../../lib";

export function applyLayerVisibility(
  map: Map,
  layerVisibility: LayerVisibility,
) {
  const areBuildingsVisible = layerVisibility?.buildings !== false;
  const areRoadsVisible = layerVisibility?.roads !== false;
  // const areCellTowersVisible = layerVisibility?.cellTowers !== false;
  // const areSensorsVisible = layerVisibility?.sensors !== false;

  setLayerVisibility(map, BUILDINGS_LAYER_ID, areBuildingsVisible);
  setLayerVisibility(map, BUILDINGS_HIGHLIGHT_LAYER_ID, areBuildingsVisible);

  setLayerVisibility(map, ROADS_LAYER_ID, areRoadsVisible);
  setLayerVisibility(map, ROADS_CASING_LAYER_ID, areRoadsVisible);
  setLayerVisibility(map, ROADS_HIGHLIGHT_LAYER_ID, areRoadsVisible);

  // setLayerVisibility(map, CELL_TOWERS_LAYER_ID, areCellTowersVisible);
  // setLayerVisibility(map, CELL_TOWERS_HIGHLIGHT_LAYER_ID, areCellTowersVisible);
  // setLayerVisibility(map, CELL_TOWERS_ICON_LAYER_ID, areCellTowersVisible);

  // setLayerVisibility(map, SENSORS_CORE_LAYER_ID, areSensorsVisible);
  // setLayerVisibility(map, SENSORS_HIGHLIGHT_LAYER_ID, areSensorsVisible);
}

type LayerGroupConfig = {
  enabled: boolean;
  ids: string[];
  ensure?: (map: Map, visible: boolean) => void;
};

export function applyLayerGroup(map: Map, config: LayerGroupConfig) {
  config.ensure?.(map, config.enabled);

  const visibility = config.enabled ? "visible" : "none";

  for (const id of config.ids) {
    if (!map.getLayer(id)) continue;

    map.setLayoutProperty(id, "visibility", visibility);
  }
}
