import { API_BASE_URL } from "@/shared/constants";
import { ensureSuccess, parseResponse } from "@/shared/utils/api";

export const updateSensorStatus = async (osmId: string, value: unknown) => {
  const response = await fetch(
    `${API_BASE_URL}/api/v1/sensor/update/status/${osmId}?sensor_status=${value}`,
    {
      method: "PATCH",
    },
  );

  ensureSuccess(response);

  return parseResponse(response);
};
