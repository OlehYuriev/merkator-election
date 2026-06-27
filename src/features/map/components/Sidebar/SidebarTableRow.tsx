import {
  BOOLEAN_FIELDS,
  DATE_TIME_FIELDS,
  NUMBER_FIELDS,
  SELECT_FIELD_OPTIONS,
} from "./config";
import { isFieldEditable, type FeatureRow } from "./utils";

import { Input } from "@/shared/ui/input";
import type { FeatureType } from "@/shared/types/geometry";
import { Button } from "@/shared/ui/Button";
import { SelectField } from "@/shared/ui/Select";

type SidebarTableRowProps = {
  row: FeatureRow;
  editingField: string | null;
  featureType: FeatureType | null;
  editingValue: string;
  isUpdating: boolean;
  setEditingValue: React.Dispatch<React.SetStateAction<string>>;
  handleConfirmEdit: (field: string) => Promise<void>;
  handleCancelEdit: () => void;
  handleStartEdit: (row: FeatureRow, featureType: FeatureType | null) => void;
};

export function SidebarTableRow({
  row,
  editingField,
  featureType,
  editingValue,
  isUpdating,
  setEditingValue,
  handleConfirmEdit,
  handleCancelEdit,
  handleStartEdit,
}: SidebarTableRowProps) {
  const isEditing = editingField === row.field;
  const isEditable = isFieldEditable(featureType, row.field);
  const isBooleanField = BOOLEAN_FIELDS.includes(row.field);
  const isDateTimeField = DATE_TIME_FIELDS.includes(row.field);
  const isNumberField = NUMBER_FIELDS.includes(row.field);
  const selectOptions =
    SELECT_FIELD_OPTIONS[row.field as keyof typeof SELECT_FIELD_OPTIONS];

  return (
    <tr>
      <th>{row.label}</th>
      <td>
        {isEditing ? (
          <span
            style={{
              display: "flex",
              gap: "8px",
              alignItems: "center",
              width: "100%",
            }}
          >
            {isBooleanField ? (
              <SelectField
                options={[
                  { value: "true", label: "Так" },
                  { value: "false", label: "Ні" },
                ]}
                value={editingValue}
                onChange={(event) => setEditingValue(event.target.value)}
                disabled={isUpdating}
                autoFocus
              />
            ) : selectOptions ? (
              <SelectField
                options={selectOptions}
                value={editingValue}
                onChange={(event) => setEditingValue(event.target.value)}
                disabled={isUpdating}
                autoFocus
              />
            ) : (
              <Input
                type={
                  isDateTimeField
                    ? "datetime-local"
                    : isNumberField
                      ? "number"
                      : "text"
                }
                value={editingValue}
                onChange={(event) => setEditingValue(event.target.value)}
                disabled={isUpdating}
                autoFocus
              />
            )}

            <Button
              variant="confirm"
              type="button"
              onClick={() => handleConfirmEdit(row.field)}
              disabled={isUpdating}
              aria-label="Зберегти"
              title="Зберегти"
              style={{
                width: "30px",
                height: "30px",
              }}
            >
              ✓
            </Button>
            <Button
              variant="cancel"
              type="button"
              onClick={handleCancelEdit}
              disabled={isUpdating}
              aria-label="Скасувати"
              title="Скасувати"
              style={{
                width: "30px",
                height: "30px",
              }}
            >
              ×
            </Button>
          </span>
        ) : (
          <Button
            variant="text"
            type="button"
            onClick={() => handleStartEdit(row, featureType)}
            disabled={!isEditable}
            title={isEditable ? "Редагувати" : "Це поле не редагується"}
          >
            {row.value}
          </Button>
        )}
      </td>
    </tr>
  );
}
