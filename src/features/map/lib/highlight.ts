import type { Map } from "maplibre-gl";

import {
  BUILDINGS_HIGHLIGHT_LAYER_ID,
  ROADS_HIGHLIGHT_LAYER_ID,
} from "../config";
import type {
  HighlightDeps,
  HighlightDepsWithFilter,
} from "../types/HighlightDeps";

import { createBuildingHighlightFilter } from "./features";

import type { MapFeature } from "@/shared/types/geometry";
import { clearBoundaryHighlight } from "@/features/administrativeBoundaries";
import { clearSensorHighlight } from "@/features/sensors";
import { EMPTY_HIGHLIGHT_FILTER } from "@/shared/constants";
import { createFeatureHighlightFilter } from "@/shared/map";
import { clearCellTowersHighlight } from "@/features/CellTowers";

type highlightProps = HighlightDeps & {
  feature: MapFeature;
};

export const clearHighlights = (map: Map, except?: string) => {
  const layers = [BUILDINGS_HIGHLIGHT_LAYER_ID, ROADS_HIGHLIGHT_LAYER_ID];
  clearSensorHighlight(map);
  clearBoundaryHighlight(map);
  clearCellTowersHighlight(map);
  for (const layerId of layers) {
    if (layerId === except) continue;

    if (map.getLayer(layerId)) {
      map.setFilter(layerId, EMPTY_HIGHLIGHT_FILTER);
    }
  }
};

export const highlightBuilding = ({
  feature,
  filtersRef,
  map,
  selectedCellTowerFeatureRef,
  selectedBuildingOsmIdRef,
  selectedRoadFeatureRef,
}: HighlightDepsWithFilter & highlightProps) => {
  const osmId = feature?.properties?.osm_id;

  selectedBuildingOsmIdRef.current = osmId ?? null;
  selectedRoadFeatureRef.current = null;
  selectedCellTowerFeatureRef.current = null;

  clearHighlights(map, BUILDINGS_HIGHLIGHT_LAYER_ID);

  if (map.getLayer(BUILDINGS_HIGHLIGHT_LAYER_ID)) {
    map.setFilter(
      BUILDINGS_HIGHLIGHT_LAYER_ID,
      createBuildingHighlightFilter(osmId, filtersRef.current?.buildings),
    );
  }
};

export const highlightRoad = ({
  feature,
  map,
  selectedCellTowerFeatureRef,
  selectedBuildingOsmIdRef,
  selectedRoadFeatureRef,
}: highlightProps) => {
  selectedRoadFeatureRef.current = feature ?? null;
  selectedBuildingOsmIdRef.current = null;
  selectedCellTowerFeatureRef.current = null;

  clearHighlights(map, ROADS_HIGHLIGHT_LAYER_ID);

  if (map.getLayer(ROADS_HIGHLIGHT_LAYER_ID)) {
    map.setFilter(
      ROADS_HIGHLIGHT_LAYER_ID,
      createFeatureHighlightFilter(feature),
    );
  }
};
