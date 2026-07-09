import { EDITABLE_FIELDS_BY_TYPE } from "../config";

import type { FeatureType } from "@/shared/types/geometry";

export const isFieldEditable = (
  featureType: FeatureType | null,
  field: string,
): boolean => {
  if (!featureType) {
    return false;
  }
  if (
    featureType !== "building" &&
    featureType !== "road" &&
    featureType !== "cellTower" &&
    featureType !== "sensor"
  ) {
    return false;
  }

  return EDITABLE_FIELDS_BY_TYPE[featureType]?.includes(field) ?? false;
};
