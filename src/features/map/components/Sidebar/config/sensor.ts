import { SENSOR_FIELDS } from "./labels";

import type { FeaturePropertyValue } from "@/shared/types/formatting";

const createOptionMap = (
  options: readonly { value: string; label: string }[],
) => {
  return Object.fromEntries(options.map((o) => [o.value, o.label]));
};

export const SENSOR_LABEL_MAPS = {
  sensor_type: createOptionMap(SENSOR_FIELDS.sensor_type),
};

export const formatSensorField = (
  field: string,
  value: FeaturePropertyValue,
) => {
  const map = SENSOR_LABEL_MAPS[field as keyof typeof SENSOR_LABEL_MAPS];

  if (map && typeof value === "string") {
    return map[value] ?? value;
  }

  return String(value ?? "—");
};

export const SENSOR_FIELDS_SET = new Set(Object.keys(SENSOR_FIELDS));
