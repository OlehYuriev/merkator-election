import { useState } from "react";

import type { FeatureType } from "../../../types/geometry";
import { isFieldEditable, type FeatureRow } from "../utils";
import { BOOLEAN_FIELDS, DATE_TIME_FIELDS } from "../config";
import {
  normalizeBooleanValue,
  toDateTimeLocalValue,
} from "../../../utils/formatters";

export function useEditField(featureId: number | string | null) {
  const [editingField, setEditingField] = useState<string | null>(null);
  const [editingValue, setEditingValue] = useState("");
  const [localError, setLocalError] = useState<string | null>(null);
  const [prevFeatureId, setPrevFeatureId] = useState(featureId);
  if (prevFeatureId !== featureId) {
    setPrevFeatureId(featureId);
    setEditingField(null);
    setEditingValue("");
    setLocalError(null);
  }

  const handleStartEdit = (
    row: FeatureRow,
    featureType: FeatureType | null,
  ) => {
    if (!isFieldEditable(featureType, row.field)) {
      return;
    }

    setEditingField(row.field);

    if (BOOLEAN_FIELDS.includes(row.field)) {
      setEditingValue(String(normalizeBooleanValue(row.rawValue)));
    } else if (DATE_TIME_FIELDS.includes(row.field)) {
      setEditingValue(toDateTimeLocalValue(row.rawValue));
    } else {
      setEditingValue(String(row.rawValue ?? ""));
    }

    setLocalError(null);
  };

  const handleCancelEdit = () => {
    setEditingField(null);
    setEditingValue("");
    setLocalError(null);
  };

  return {
    editingField,
    editingValue,
    setEditingValue,
    localError,
    setLocalError,
    handleStartEdit,
    handleCancelEdit,
  };
}
