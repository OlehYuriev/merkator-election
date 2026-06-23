import type { Map } from "maplibre-gl";

const TERRAIN_SOURCE_ID = "terrain";

const TERRAIN_TILES = [
  "https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{z}/{x}/{y}.png",
];

export const addTerrain = (map: Map) => {
  if (!map.getSource(TERRAIN_SOURCE_ID)) {
    map.addSource(TERRAIN_SOURCE_ID, {
      type: "raster-dem",
      tiles: TERRAIN_TILES,
      tileSize: 256,
      encoding: "terrarium",
      minzoom: 11,
      maxzoom: 14,
    });
  }

  if (!map.getLayer("hillshade")) {
    map.addLayer({
      id: "hillshade",
      type: "hillshade",
      source: TERRAIN_SOURCE_ID,
      minzoom: 11,
      paint: {
        "hillshade-exaggeration": 0.8,
        "hillshade-shadow-color": "#1f1f1f",
        "hillshade-highlight-color": "#ffffff",
        "hillshade-accent-color": "#888888",
        "hillshade-illumination-direction": 315,
        "hillshade-illumination-anchor": "map",
      },
    });
  }

  map.setTerrain({
    source: TERRAIN_SOURCE_ID,
    exaggeration: 1,
  });
};
