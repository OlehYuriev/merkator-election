import type { Map, MapGeoJSONFeature, LngLatLike } from "maplibre-gl";

import type { SearchMapObject } from "@/shared/types/map";
import type { ApiTile, Coordinates } from "@/shared/types/geometry";
export const lngLatToTile = (lngLat: Coordinates, zoom: number): ApiTile => {
  const z = Math.floor(zoom);
  const latRad = (lngLat.lat * Math.PI) / 180;
  const n = 2 ** z;

  const x = Math.floor(((lngLat.lng + 180) / 360) * n);
  const y = Math.floor(
    ((1 - Math.log(Math.tan(latRad) + 1 / Math.cos(latRad)) / Math.PI) / 2) * n,
  );

  return {
    x,
    y,
    z,
  };
};

const isLngLat = (value: unknown): value is [number, number] =>
  Array.isArray(value) &&
  value.length >= 2 &&
  typeof value[0] === "number" &&
  typeof value[1] === "number";

export const getSearchResultCoordinates = (
  result: SearchMapObject,
): [number, number] | null => {
  if (!result) {
    return null;
  }

  if (isLngLat(result.center)) {
    return result.center;
  }

  if (isLngLat(result.coordinates)) {
    return result.coordinates;
  }

  const geometry = result.geometry;
  if (geometry && geometry.type !== "GeometryCollection") {
    const coordinates = geometry.coordinates;

    if (Array.isArray(coordinates)) {
      if (isLngLat(coordinates)) {
        return coordinates;
      }

      if (Array.isArray(coordinates[0]) && isLngLat(coordinates[0])) {
        return coordinates[0];
      }

      if (
        Array.isArray(coordinates[0]) &&
        Array.isArray(coordinates[0][0]) &&
        isLngLat(coordinates[0][0])
      ) {
        return coordinates[0][0];
      }
    }
  }
  const longitude = result.lon ?? result.lng ?? result.longitude;
  const latitude = result.lat ?? result.latitude;

  if (longitude !== undefined && latitude !== undefined) {
    return [Number(longitude), Number(latitude)];
  }

  return null;
};

export function focusFeature(map: Map, feature: MapGeoJSONFeature) {
  let center: LngLatLike | undefined;

  switch (feature.geometry.type) {
    case "Point": {
      const coords = feature.geometry.coordinates;
      if (isLngLat(coords)) center = coords;
      break;
    }

    case "LineString": {
      const coords = feature.geometry.coordinates;
      const mid = coords[Math.floor(coords.length / 2)];
      if (isLngLat(mid)) center = mid;
      break;
    }

    case "Polygon": {
      const first = feature.geometry.coordinates[0]?.[0];
      if (isLngLat(first)) center = first;
      break;
    }

    default:
      return;
  }

  if (!center) return;

  map.flyTo({
    center,
    zoom: Math.max(map.getZoom(), 16),
  });
}
