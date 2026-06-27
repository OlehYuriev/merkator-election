import { BOOLEAN_FIELDS, DATE_TIME_FIELDS, NUMBER_FIELDS } from "../config";

import { fromDateTimeLocalValue } from "@/shared/utils";

export const getValueToSave = (field: string, editingValue: string) => {
  if (BOOLEAN_FIELDS.includes(field)) {
    return editingValue === "true";
  }

  if (DATE_TIME_FIELDS.includes(field)) {
    return fromDateTimeLocalValue(editingValue);
  }

  if (NUMBER_FIELDS.includes(field)) {
    return Number(editingValue);
  }

  return editingValue;
};
