import { useCallback, useRef } from "react";
import type { Map } from "maplibre-gl";

import { createBuildingHighlightFilter } from "../lib";
import {
  BUILDINGS_HIGHLIGHT_LAYER_ID,
  CELL_TOWERS_HIGHLIGHT_LAYER_ID,
  EMPTY_HIGHLIGHT_FILTER,
  ROADS_HIGHLIGHT_LAYER_ID,
  SENSORS_HIGHLIGHT_LAYER_ID,
} from "../config";

import type { MapFeature } from "@/shared/types/geometry";
import type { Filters } from "@/shared/types/filters";

export const useSelectedFeature = (
  mapRef: React.RefObject<Map | null>,
  filtersRef: React.MutableRefObject<Filters>,
) => {
  const selectedBuildingOsmIdRef = useRef<string | null>(null);
  const selectedRoadFeatureRef = useRef<MapFeature | null>(null);
  const selectedCellTowerFeatureRef = useRef<MapFeature | null>(null);

  const clearSelectedFeature = useCallback(() => {
    const map = mapRef.current;
    selectedBuildingOsmIdRef.current = null;
    selectedRoadFeatureRef.current = null;
    selectedCellTowerFeatureRef.current = null;

    if (!map) return;

    if (map.getLayer(BUILDINGS_HIGHLIGHT_LAYER_ID)) {
      map.setFilter(BUILDINGS_HIGHLIGHT_LAYER_ID, EMPTY_HIGHLIGHT_FILTER);
    }
    if (map.getLayer(ROADS_HIGHLIGHT_LAYER_ID)) {
      map.setFilter(ROADS_HIGHLIGHT_LAYER_ID, EMPTY_HIGHLIGHT_FILTER);
    }
    if (map.getLayer(CELL_TOWERS_HIGHLIGHT_LAYER_ID)) {
      map.setFilter(CELL_TOWERS_HIGHLIGHT_LAYER_ID, EMPTY_HIGHLIGHT_FILTER);
    }
    if (map.getLayer(SENSORS_HIGHLIGHT_LAYER_ID)) {
      map.setFilter(SENSORS_HIGHLIGHT_LAYER_ID, EMPTY_HIGHLIGHT_FILTER);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const selectBuildingFeature = useCallback((feature: MapFeature) => {
    const map = mapRef.current;
    if (!map || !feature) {
      return;
    }

    const osmId = feature.properties?.osm_id;
    selectedBuildingOsmIdRef.current = osmId ?? null;
    selectedRoadFeatureRef.current = null;
    selectedCellTowerFeatureRef.current = null;

    if (map.getLayer(BUILDINGS_HIGHLIGHT_LAYER_ID)) {
      map.setFilter(
        BUILDINGS_HIGHLIGHT_LAYER_ID,
        createBuildingHighlightFilter(osmId, filtersRef.current?.buildings),
      );
    }

    if (map.getLayer(ROADS_HIGHLIGHT_LAYER_ID)) {
      map.setFilter(ROADS_HIGHLIGHT_LAYER_ID, EMPTY_HIGHLIGHT_FILTER);
    }

    if (map.getLayer(CELL_TOWERS_HIGHLIGHT_LAYER_ID)) {
      map.setFilter(CELL_TOWERS_HIGHLIGHT_LAYER_ID, EMPTY_HIGHLIGHT_FILTER);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return {
    selectedBuildingOsmIdRef,
    selectedRoadFeatureRef,
    selectedCellTowerFeatureRef,
    selectBuildingFeature,
    clearSelectedFeature,
  };
};
