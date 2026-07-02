import { useEffect } from "react";
import type { Map } from "maplibre-gl";

import { applyLayerFilters } from "../layers/applyFilters";

import type { Filters } from "@/shared/types/filters";

type UseMapFiltersProps = {
  mapRef: React.RefObject<Map | null>;
  filters: Filters;
};

export const useMapFilters = ({ mapRef, filters }: UseMapFiltersProps) => {
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    const applyFilters = () => {
      if (!map.isStyleLoaded()) return;

      applyLayerFilters(map, filters);
    };

    applyFilters();

    map.on("idle", applyFilters);

    return () => {
      map.off("idle", applyFilters);
    };
  }, [filters, mapRef]);
};
