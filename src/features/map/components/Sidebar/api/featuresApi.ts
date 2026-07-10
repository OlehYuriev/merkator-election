import { isSensorFeature, updateSensorStatus } from "@/features/sensors";
import { API_BASE_URL } from "@/shared/constants";
import type { UpdateFeatureFieldParams } from "@/shared/types";
import { ensureSuccess, parseResponse } from "@/shared/utils/api";

type VectorFeatureType = "road" | "building" | "cellTower";

const UPDATE_ENDPOINTS: Record<VectorFeatureType, (osmId: string) => string> = {
  building: (osmId) => `${API_BASE_URL}/api/v1/building/update/${osmId}`,
  road: (osmId) => `${API_BASE_URL}/api/v1/road/update/${osmId}`,
  cellTower: (osmId) => `${API_BASE_URL}/api/v1/cell-tower/update/${osmId}`,
};

const updateVectorFeature = async ({
  endpoint,
  field,
  value,
  tile,
}: {
  endpoint: string;
  field: string;
  value: unknown;
  tile: { x: number; y: number; z: number };
}) => {
  const response = await fetch(endpoint, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      [field]: value,
      tile,
    }),
  });

  ensureSuccess(response);

  return parseResponse(response);
};

export const updateFeatureField = async ({
  featureType,
  osm_id,
  field,
  value,
  tile,
}: UpdateFeatureFieldParams) => {
  if (isSensorFeature(featureType)) {
    return updateSensorStatus(osm_id, value);
  }

  if (!tile) {
    throw new Error("Tile is required for feature update.");
  }

  const createEndpoint = UPDATE_ENDPOINTS[featureType as VectorFeatureType];

  if (!createEndpoint) {
    throw new Error(`Unsupported feature type: ${featureType}`);
  }

  return updateVectorFeature({
    endpoint: createEndpoint(osm_id),
    field,
    value,
    tile,
  });
};
