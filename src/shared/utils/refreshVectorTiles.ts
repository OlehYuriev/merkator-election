import type { VectorTileSource, Map } from "maplibre-gl";

export const refreshVectorTiles = (map: Map, sourceId: string, url: string) => {
  if (!map) return;

  const source = map.getSource(sourceId);

  if (!source || !(source as VectorTileSource).setUrl) return;

  const vectorSource = source as VectorTileSource;

  const baseUrl = url;
  if (baseUrl) {
    vectorSource.setUrl(`${baseUrl}`);
  }
};
