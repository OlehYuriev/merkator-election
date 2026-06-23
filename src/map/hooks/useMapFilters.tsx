import { useEffect } from "react";
import type { Map } from "maplibre-gl";

import {
  applyHighlightFilters,
  applyLayerFilters,
  applyLayerVisibility,
} from "../layers/applyFilters";

import type { MapFeature } from "@/types/geometry";
import type { Filters } from "@/types/filters";

type UseMapFiltersProps = {
  mapRef: React.RefObject<Map | null>;
  filters: Filters;
  selectedBuildingOsmIdRef: React.RefObject<string | null>;
  selectedRoadFeatureRef: React.RefObject<MapFeature | null>;
  selectedCellTowerFeatureRef: React.RefObject<MapFeature | null>;
};

export const useMapFilters = ({
  mapRef,
  filters,
  selectedBuildingOsmIdRef,
  selectedRoadFeatureRef,
  selectedCellTowerFeatureRef,
}: UseMapFiltersProps) => {
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    const applyFilters = () => {
      if (!map.isStyleLoaded()) return;
      const { areBuildingsVisible, areRoadsVisible, areCellTowersVisible } =
        applyLayerVisibility(map, filters);

      applyLayerFilters(map, filters);

      applyHighlightFilters({
        map,
        filters,
        areBuildingsVisible,
        areRoadsVisible,
        areCellTowersVisible,
        selectedBuildingOsmIdRef,
        selectedRoadFeatureRef,
        selectedCellTowerFeatureRef,
      });
    };

    if (map.isStyleLoaded()) {
      applyFilters();
      return;
    }
    try {
      applyFilters();
      return;
    } catch (error) {
      console.error("Error waiting for style to load:", error);
    }

    map.once("load", applyFilters);
  }, [
    filters,
    mapRef,
    selectedBuildingOsmIdRef,
    selectedCellTowerFeatureRef,
    selectedRoadFeatureRef,
  ]);
};
