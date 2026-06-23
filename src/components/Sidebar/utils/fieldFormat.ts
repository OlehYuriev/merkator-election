import type {
  FeatureProperties,
  FeaturePropertyValue,
} from "../../../types/formatting";
import {
  formatBooleanValue,
  formatDateTime,
  formatHeight,
  formatValue,
} from "../../../utils/formatters";
import {
  BOOLEAN_FIELDS,
  BUILDING_TYPE_LABELS,
  DATE_TIME_FIELDS,
  FIELD_LABELS,
  formatSensorField,
  LOADING_LABELS,
  SENSOR_FIELDS_SET,
  STATE_LABELS,
  TYPE_OF_SUPPLY_LABELS,
  type FeatureField,
} from "../config";

type DateTimeFeatureField = (typeof DATE_TIME_FIELDS)[number];

const getMappedLabel = <T extends string>(
  labels: Record<T, string>,
  value: FeaturePropertyValue,
): string => {
  if (typeof value === "string" && value in labels) {
    return labels[value as T];
  }

  return formatValue(value);
};

const isBooleanField = (field: FeatureField | string): boolean => {
  return (BOOLEAN_FIELDS as readonly string[]).includes(field);
};

const isDateTimeField = (
  field: FeatureField | string,
): field is DateTimeFeatureField => {
  return (DATE_TIME_FIELDS as readonly string[]).includes(field);
};

export const getFieldLabel = (field: FeatureField | (string & {})): string => {
  if (field in FIELD_LABELS) {
    return FIELD_LABELS[field as FeatureField];
  }

  return field;
};

export const getRawValue = (
  properties: FeatureProperties,
  field: FeatureField | string,
): FeaturePropertyValue | "" => {
  return properties[field] ?? "";
};

export const getFormattedValue = (
  properties: FeatureProperties,
  field: FeatureField | string,
): string => {
  const value = properties[field];

  if (isBooleanField(field)) {
    return formatBooleanValue(value);
  }

  if (field === "height" || field === "height_m") {
    return formatHeight(value);
  }

  if (isDateTimeField(field)) {
    return formatDateTime(value);
  }

  if (field === "building") {
    return getMappedLabel(BUILDING_TYPE_LABELS, properties.building);
  }

  if (field === "state") {
    return getMappedLabel(STATE_LABELS, properties.state);
  }

  if (field === "loading") {
    return getMappedLabel(LOADING_LABELS, properties.loading);
  }

  if (field === "type_of_supply") {
    return getMappedLabel(TYPE_OF_SUPPLY_LABELS, properties.type_of_supply);
  }

  // ----------------
  if (field === "lux") {
    return typeof value === "number" ? `${value.toFixed(2)} %` : "—";
  }
  if (SENSOR_FIELDS_SET.has(field)) {
    return formatSensorField(field, value);
  }

  return formatValue(value);
};
