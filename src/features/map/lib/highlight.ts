import type { Map } from "maplibre-gl";

import {
  BUILDINGS_HIGHLIGHT_LAYER_ID,
  CELL_TOWERS_HIGHLIGHT_LAYER_ID,
  EMPTY_HIGHLIGHT_FILTER,
  ROADS_HIGHLIGHT_LAYER_ID,
  SENSORS_HIGHLIGHT_LAYER_ID,
} from "../config";
import type {
  HighlightDeps,
  HighlightDepsWithFilter,
} from "../types/HighlightDeps";

import {
  createBuildingHighlightFilter,
  createFeatureHighlightFilter,
} from "./features";

import type { MapFeature } from "@/shared/types/geometry";
import { clearBoundaryHighlight } from "@/features/administrativeBoundaries";

type highlightProps = HighlightDeps & {
  feature: MapFeature;
};

export const clearHighlights = (map: Map, except?: string) => {
  const layers = [
    BUILDINGS_HIGHLIGHT_LAYER_ID,
    ROADS_HIGHLIGHT_LAYER_ID,
    CELL_TOWERS_HIGHLIGHT_LAYER_ID,
    SENSORS_HIGHLIGHT_LAYER_ID,
  ];
  clearBoundaryHighlight(map);
  for (const layerId of layers) {
    if (layerId === except) continue;

    if (map.getLayer(layerId)) {
      map.setFilter(layerId, EMPTY_HIGHLIGHT_FILTER);
    }
  }
};

export const highlightCellTower = ({
  feature,
  map,
  selectedCellTowerFeatureRef,
  selectedBuildingOsmIdRef,
  selectedRoadFeatureRef,
}: highlightProps) => {
  selectedCellTowerFeatureRef.current = feature ?? null;
  selectedBuildingOsmIdRef.current = null;
  selectedRoadFeatureRef.current = null;

  clearHighlights(map, CELL_TOWERS_HIGHLIGHT_LAYER_ID);

  if (map.getLayer(CELL_TOWERS_HIGHLIGHT_LAYER_ID)) {
    map.setFilter(
      CELL_TOWERS_HIGHLIGHT_LAYER_ID,
      createFeatureHighlightFilter(feature),
    );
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

export const highlightSensor = ({
  feature,
  map,
  selectedCellTowerFeatureRef,
  selectedBuildingOsmIdRef,
  selectedRoadFeatureRef,
}: highlightProps) => {
  selectedRoadFeatureRef.current = null;
  selectedBuildingOsmIdRef.current = null;
  selectedCellTowerFeatureRef.current = null;

  clearHighlights(map, SENSORS_HIGHLIGHT_LAYER_ID);

  if (map.getLayer(SENSORS_HIGHLIGHT_LAYER_ID)) {
    map.setFilter(SENSORS_HIGHLIGHT_LAYER_ID, [
      "==",
      ["get", "id"],
      feature?.properties?.id,
    ]);
  }
};
