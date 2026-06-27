import type { Map } from "maplibre-gl";

import {
  BUILDINGS_HIGHLIGHT_LAYER_ID,
  CELL_TOWERS_HIGHLIGHT_LAYER_ID,
  EMPTY_HIGHLIGHT_FILTER,
  ROADS_HIGHLIGHT_LAYER_ID,
} from "../../config";
import {
  createBuildingHighlightFilter,
  createFeatureHighlightFilter,
  setLayerFilter,
} from "../../lib";

import { applyLayerStyles } from "./applyLayerStyles";

import type { Filters } from "@/shared/types/filters";
import type { MapFeature } from "@/shared/types/geometry";

type Props = {
  map: Map;
  filters: Filters;
  areBuildingsVisible: boolean;
  areRoadsVisible: boolean;
  areCellTowersVisible: boolean;
  selectedBuildingOsmIdRef: React.MutableRefObject<string | null>;
  selectedRoadFeatureRef: React.MutableRefObject<MapFeature | null>;
  selectedCellTowerFeatureRef: React.MutableRefObject<MapFeature | null>;
};

export function applyHighlightFilters({
  map,
  filters,
  areBuildingsVisible,
  areRoadsVisible,
  areCellTowersVisible,
  selectedBuildingOsmIdRef,
  selectedRoadFeatureRef,
  selectedCellTowerFeatureRef,
}: Props) {
  if (!areBuildingsVisible && selectedBuildingOsmIdRef.current !== null) {
    selectedBuildingOsmIdRef.current = null;
    setLayerFilter(map, BUILDINGS_HIGHLIGHT_LAYER_ID, EMPTY_HIGHLIGHT_FILTER);
  }

  if (!areRoadsVisible && selectedRoadFeatureRef.current !== null) {
    selectedRoadFeatureRef.current = null;
    setLayerFilter(map, ROADS_HIGHLIGHT_LAYER_ID, EMPTY_HIGHLIGHT_FILTER);
  }

  if (!areCellTowersVisible && selectedCellTowerFeatureRef.current !== null) {
    selectedCellTowerFeatureRef.current = null;
    setLayerFilter(map, CELL_TOWERS_HIGHLIGHT_LAYER_ID, EMPTY_HIGHLIGHT_FILTER);
  }

  applyLayerStyles(map);

  if (areBuildingsVisible) {
    setLayerFilter(
      map,
      BUILDINGS_HIGHLIGHT_LAYER_ID,
      createBuildingHighlightFilter(
        selectedBuildingOsmIdRef.current,
        filters?.buildings,
      ),
    );
  }

  if (areRoadsVisible) {
    setLayerFilter(
      map,
      ROADS_HIGHLIGHT_LAYER_ID,
      createFeatureHighlightFilter(selectedRoadFeatureRef.current),
    );
  }

  if (areCellTowersVisible) {
    setLayerFilter(
      map,
      CELL_TOWERS_HIGHLIGHT_LAYER_ID,
      createFeatureHighlightFilter(selectedCellTowerFeatureRef.current),
    );
  }
}
