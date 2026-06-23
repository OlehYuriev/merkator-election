import { fromDateTimeLocalValue } from "../../../utils/formatters";
import { BOOLEAN_FIELDS, DATE_TIME_FIELDS, NUMBER_FIELDS } from "../config";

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
