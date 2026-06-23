import type { FeatureType } from "../../../types/geometry";
import { EDITABLE_FIELDS_BY_TYPE } from "../config";
export const isFieldEditable = (
  featureType: FeatureType | null,
  field: string,
): boolean => {
  if (!featureType) {
    return false;
  }

  return EDITABLE_FIELDS_BY_TYPE[featureType]?.includes(field) ?? false;
};
