import type { Map } from "maplibre-gl";
import { useCallback } from "react";

import {
  BUILDINGS_SOURCE_ID,
  BUILDINGS_SOURCE_URL,
  CELL_TOWERS_SOURCE_ID,
  CELL_TOWERS_SOURCE_URL,
  ROADS_SOURCE_ID,
  ROADS_SOURCE_URL,
} from "../config";

import { refreshVectorTiles } from "@/shared/utils";

export const useMapTiles = (mapRef: React.RefObject<Map | null>) => {
  const refreshBuildingsTiles = useCallback(() => {
    if (!mapRef.current) return;
    refreshVectorTiles(
      mapRef.current,
      BUILDINGS_SOURCE_ID,
      BUILDINGS_SOURCE_URL,
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const refreshRoadsTiles = useCallback(() => {
    if (!mapRef.current) return;
    refreshVectorTiles(mapRef.current, ROADS_SOURCE_ID, ROADS_SOURCE_URL);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const refreshCellTowersTiles = useCallback(() => {
    if (!mapRef.current) return;
    refreshVectorTiles(
      mapRef.current,
      CELL_TOWERS_SOURCE_ID,
      CELL_TOWERS_SOURCE_URL,
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return {
    refreshBuildingsTiles,
    refreshRoadsTiles,
    refreshCellTowersTiles,
  };
};
