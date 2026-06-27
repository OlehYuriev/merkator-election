import type { Map } from "maplibre-gl";

import { getSearchResultCoordinates } from "./geo";
import { findRenderedBuildingFeatureByOsmId } from "./findRenderedBuildingFeatureByOsmId";

import type { MapFeature } from "@/shared/types/geometry";
import type { SearchMapObject } from "@/shared/types/map";

type ReturnFlyToAndFindFeature = {
  feature: MapFeature | null;
  coordinates: [number, number];
};

export const flyToAndFindFeature = async (
  map: Map,
  result: SearchMapObject,
): Promise<ReturnFlyToAndFindFeature | null> => {
  const coordinates = getSearchResultCoordinates(result);
  if (!coordinates) return null;

  map.flyTo({
    center: coordinates,
    zoom: Math.max(map.getZoom(), 17),
    duration: 900,
    essential: true,
  });

  await new Promise((resolve) => map.once("moveend", resolve));

  const feature = await findRenderedBuildingFeatureByOsmId(result.osm_id, map);

  return { feature, coordinates };
};
