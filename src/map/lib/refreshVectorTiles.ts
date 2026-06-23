import type { VectorTileSource, Map } from "maplibre-gl";

import {
  BUILDINGS_SOURCE_ID,
  BUILDINGS_SOURCE_URL,
  CELL_TOWERS_SOURCE_ID,
  CELL_TOWERS_SOURCE_URL,
  ROADS_SOURCE_ID,
  ROADS_SOURCE_URL,
  SENSORS_SOURCE_ID,
  SENSORS_SOURCE_URL,
} from "../config";

export const refreshVectorTiles = (sourceId: string, map: Map) => {
  if (!map) return;

  const source = map.getSource(sourceId);

  if (!source || !(source as VectorTileSource).setUrl) return;

  const vectorSource = source as VectorTileSource;
  // const timestamp = Date.now();

  const urlMap: Record<string, string> = {
    [BUILDINGS_SOURCE_ID]: BUILDINGS_SOURCE_URL,
    [ROADS_SOURCE_ID]: ROADS_SOURCE_URL,
    [CELL_TOWERS_SOURCE_ID]: CELL_TOWERS_SOURCE_URL,
    [SENSORS_SOURCE_ID]: SENSORS_SOURCE_URL,
  };

  const baseUrl = urlMap[sourceId];
  if (baseUrl) {
    vectorSource.setUrl(`${baseUrl}`);
  }
};
