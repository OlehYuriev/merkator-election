import { SENSORS_SOURCE_ID } from "@/features/map/config";
import type { UpdateFeatureFieldParams } from "@/shared/types";

const API_BASE_URL = "http://100.96.69.118";

const UPDATE_ENDPOINTS = {
  building: (osmId: string) =>
    `${API_BASE_URL}/api/v1/building/update/${osmId}`,
  road: (osmId: string) => `${API_BASE_URL}/api/v1/road/update/${osmId}`,
  cellTower: (osmId: string) =>
    `${API_BASE_URL}/api/v1/cell-tower/update/${osmId}`,
  sensor: (osmId: string) =>
    `${API_BASE_URL}/api/v1/street-lamp/update/${osmId}`,
};

export const updateFeatureField = async ({
  featureType,
  osm_id,
  field,
  value,
  tile,
}: UpdateFeatureFieldParams) => {
  const createEndpoint = UPDATE_ENDPOINTS[featureType];

  if (!createEndpoint) {
    throw new Error(`Unsupported feature type: ${featureType}`);
  }

  if (!tile) {
    throw new Error("Tile is required for feature update.");
  }

  if (featureType === SENSORS_SOURCE_ID) {
    const response = await fetch(
      `${API_BASE_URL}/api/v1/sensor/update/status/${osm_id}?sensor_status=${value}`,
      {
        method: "PATCH",
      },
    );

    if (!response.ok) {
      throw new Error(
        `Failed to update feature field. Status: ${response.status}`,
      );
    }

    return response.json();
  }

  const response = await fetch(createEndpoint(osm_id), {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      [field]: value,
      tile: {
        x: tile.x,
        y: tile.y,
        z: tile.z,
      },
    }),
  });

  if (!response.ok) {
    throw new Error(
      `Failed to update feature field. Status: ${response.status}`,
    );
  }

  const contentType = response.headers.get("content-type");

  if (contentType?.includes("application/json")) {
    return response.json();
  }

  return null;
};

export const updateBuildingFeatureField = async ({
  osm_id,
  field,
  value,
  tile,
}: UpdateFeatureFieldParams) => {
  return updateFeatureField({
    featureType: "building",
    osm_id,
    field,
    value,
    tile,
  });
};

export const updateRoadFeatureField = async ({
  osm_id,
  field,
  value,
  tile,
}: UpdateFeatureFieldParams) => {
  return updateFeatureField({
    featureType: "road",
    osm_id,
    field,
    value,
    tile,
  });
};

export const updateCellTowerFeatureField = async ({
  osm_id,
  field,
  value,
  tile,
}: UpdateFeatureFieldParams) => {
  return updateFeatureField({
    featureType: "cellTower",
    osm_id,
    field,
    value,
    tile,
  });
};
