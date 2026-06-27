import { useEffect } from "react";
import type { Map } from "maplibre-gl";

import {
  applyLayerFilters,
  applyLayerVisibility,
} from "../layers/applyFilters";
import type { LayerVisibility } from "../components/Map/constants/visibleLayers";

import type { Filters } from "@/shared/types/filters";

type UseMapFiltersProps = {
  mapRef: React.RefObject<Map | null>;
  filters: Filters;
  layerVisibility: LayerVisibility;
};

export const useMapFilters = ({
  mapRef,
  filters,

  layerVisibility,
}: UseMapFiltersProps) => {
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    const applyFilters = () => {
      if (!map.isStyleLoaded()) return;

      applyLayerVisibility(map, layerVisibility);
      applyLayerFilters(map, filters);

      // const areBuildingsVisible = layerVisibility?.buildings !== false;
      // const areRoadsVisible = layerVisibility?.roads !== false;
      // const areCellTowersVisible = layerVisibility?.cellTowers !== false;
      // const areSensorsVisible = layerVisibility?.sensors !== false;

      // applyHighlightFilters({
      //   map,
      //   filters,
      //   areBuildingsVisible,
      //   areRoadsVisible,
      //   areCellTowersVisible,
      //   selectedBuildingOsmIdRef,
      //   selectedRoadFeatureRef,
      //   selectedCellTowerFeatureRef,
      // });
    };

    applyFilters();

    const handleStyleData = () => {
      applyFilters();
    };

    map.on("styledata", handleStyleData);
    map.on("idle", handleStyleData);

    return () => {
      map.off("styledata", handleStyleData);
      map.off("idle", handleStyleData);
    };
  }, [filters, mapRef, layerVisibility]);
};
