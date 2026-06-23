import type { Map } from "maplibre-gl";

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
} from "@/map/config";
import { setLayerVisibility } from "@/map/lib";
import type { Filters } from "@/types/filters";

export function applyLayerVisibility(map: Map, filters: Filters) {
  const areBuildingsVisible = filters?.buildings?.isVisible !== false;
  const areRoadsVisible = filters?.roads?.isVisible !== false;
  const areCellTowersVisible = filters?.cellTowers?.isVisible !== false;
  const areSensorsVisible = filters?.sensors?.isVisible !== false;

  setLayerVisibility(map, BUILDINGS_LAYER_ID, areBuildingsVisible);
  setLayerVisibility(map, BUILDINGS_HIGHLIGHT_LAYER_ID, areBuildingsVisible);

  setLayerVisibility(map, ROADS_LAYER_ID, areRoadsVisible);
  setLayerVisibility(map, ROADS_CASING_LAYER_ID, areRoadsVisible);
  setLayerVisibility(map, ROADS_HIGHLIGHT_LAYER_ID, areRoadsVisible);

  setLayerVisibility(map, CELL_TOWERS_LAYER_ID, areCellTowersVisible);
  setLayerVisibility(map, CELL_TOWERS_HIGHLIGHT_LAYER_ID, areCellTowersVisible);
  setLayerVisibility(map, CELL_TOWERS_ICON_LAYER_ID, areCellTowersVisible);

  setLayerVisibility(map, SENSORS_CORE_LAYER_ID, areSensorsVisible);
  setLayerVisibility(map, SENSORS_HIGHLIGHT_LAYER_ID, areSensorsVisible);

  return {
    areBuildingsVisible,
    areRoadsVisible,
    areCellTowersVisible,
    areSensorsVisible,
  };
}
