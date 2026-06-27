import type { Map } from "maplibre-gl";

import { BUILDINGS_LAYER_ID, BUILDINGS_SOURCE_ID } from "../config";

import { sleep } from "./sleep";
import { waitForSourceLoaded } from "./waitForSourceLoaded";

import type { MapFeature } from "@/shared/types/geometry";

export const findRenderedBuildingFeatureByOsmId = async (
  osmId: number,
  map: Map | null,
): Promise<MapFeature | null> => {
  if (!map || osmId == null || !map.getLayer(BUILDINGS_LAYER_ID)) {
    return null;
  }

  const normalizedOsmId = String(osmId);
  const maxAttempts = 60;
  // wait for the source to be loaded before querying features

  for (let attempt = 0; attempt < maxAttempts; attempt += 1) {
    const features = map.queryRenderedFeatures({
      layers: [BUILDINGS_LAYER_ID],
    });
    const feature = features.find(
      (feature) => String(feature.properties?.osm_id) === normalizedOsmId,
    );

    if (feature) {
      return feature;
    }

    await sleep(100);
  }
  await waitForSourceLoaded(BUILDINGS_SOURCE_ID, map);
  for (let attempt = 0; attempt < maxAttempts; attempt += 1) {
    const features = map.queryRenderedFeatures({
      layers: [BUILDINGS_LAYER_ID],
    });
    const feature = features.find(
      (feature) => String(feature.properties?.osm_id) === normalizedOsmId,
    );

    if (feature) {
      return feature;
    }

    await sleep(100);
  }
  return null;
};
