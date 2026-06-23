import type { Map } from "maplibre-gl";
import { useCallback } from "react";

import { refreshVectorTiles } from "@/map/lib";
import {
  BUILDINGS_SOURCE_ID,
  ROADS_SOURCE_ID,
  CELL_TOWERS_SOURCE_ID,
  SENSORS_SOURCE_ID,
} from "@/map/config";

export const useMapTiles = (mapRef: React.RefObject<Map | null>) => {
  const refreshBuildingsTiles = useCallback(() => {
    if (!mapRef.current) return;
    refreshVectorTiles(BUILDINGS_SOURCE_ID, mapRef.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const refreshRoadsTiles = useCallback(() => {
    if (!mapRef.current) return;
    refreshVectorTiles(ROADS_SOURCE_ID, mapRef.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const refreshCellTowersTiles = useCallback(() => {
    if (!mapRef.current) return;
    refreshVectorTiles(CELL_TOWERS_SOURCE_ID, mapRef.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const refreshSensorsTiles = useCallback(() => {
    if (!mapRef.current) return;
    refreshVectorTiles(SENSORS_SOURCE_ID, mapRef.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return {
    refreshBuildingsTiles,
    refreshRoadsTiles,
    refreshCellTowersTiles,
    refreshSensorsTiles,
  };
};
