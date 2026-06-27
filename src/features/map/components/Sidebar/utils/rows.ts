import { FEATURE_MAIN_FIELDS } from "../config";

import { getFieldLabel, getFormattedValue, getRawValue } from "./fieldFormat";

import type { FeatureType } from "@/shared/types/geometry";
import type {
  FeatureProperties,
  FeaturePropertyValue,
} from "@/shared/types/formatting";

export type FeatureRow = {
  field: string;
  label: string;
  value: string;
  rawValue: FeaturePropertyValue | "";
};

export const createRows = (
  properties: FeatureProperties,
  featureType: FeatureType | null,
): FeatureRow[] => {
  if (!featureType) {
    return [];
  }

  const mainFields = FEATURE_MAIN_FIELDS[featureType];
  const usedFields = new Set<string>();
  const rows: FeatureRow[] = [];

  mainFields.forEach((field) => {
    usedFields.add(field);

    rows.push({
      field,
      label: getFieldLabel(field),
      value: getFormattedValue(properties, field),
      rawValue: getRawValue(properties, field),
    });
  });

  if (featureType === "building") {
    for (const key in properties) {
      if (usedFields.has(key)) {
        continue;
      }

      rows.push({
        field: key,
        label: getFieldLabel(key),
        value: getFormattedValue(properties, key),
        rawValue: getRawValue(properties, key),
      });
    }
  }

  return rows;
};
