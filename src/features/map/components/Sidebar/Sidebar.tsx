import { useMemo } from "react";

import { createRows } from "./utils";
import { FEATURE_TYPE_TITLES, NUMBER_FIELDS } from "./config";
import { SidebarTableRow } from "./SidebarTableRow";
import { getValueToSave } from "./utils/getValueToSave";
import styles from "./Sidebar.module.css";
import { useEditField } from "./hooks/useEditField";

import { ErrorMessage } from "@/shared/ui/ErrorMessage";
import { Drawer } from "@/shared/ui/Drawer";
import type { FeatureType, MapFeature, Tile } from "@/shared/types/geometry";
import { useUpdateFeatureField } from "@/features/map/components/Sidebar/hooks/useUpdateFeatureField";

type SidebarProps = {
  feature: MapFeature | null;
  featureType: FeatureType | null;
  featureId: number | string | null;
  tile: Tile | null;
  onClose: () => void;
  onFeatureUpdate: ({
    field,
    value,
  }: {
    field: string;
    value: string | number | boolean;
  }) => void;
};

const Sidebar = ({
  feature,
  featureType,
  featureId,
  tile,
  onClose,
  onFeatureUpdate,
}: SidebarProps) => {
  const {
    editingField,
    editingValue,
    setEditingValue,
    localError,
    setLocalError,
    handleStartEdit,
    handleCancelEdit,
  } = useEditField(featureId);

  const { updateField, isUpdating, error } = useUpdateFeatureField();

  const properties = useMemo(() => {
    return feature?.properties ?? {};
  }, [feature]);

  const rows = useMemo(() => {
    return createRows(properties, featureType);
  }, [properties, featureType]);

  const handleConfirmEdit = async (field: string) => {
    const actualFeatureId = properties.osm_id ?? featureId;

    if (!featureType || !actualFeatureId) {
      setLocalError("Неможливо оновити поле: відсутній ID обʼєкта.");
      return;
    }

    if (!tile) {
      setLocalError("Неможливо оновити поле: відсутній tile обʼєкта.");
      return;
    }

    const valueToSave = getValueToSave(field, editingValue);

    if (NUMBER_FIELDS.includes(field) && Number.isNaN(valueToSave)) {
      setLocalError("Значення має бути числом.");
      return;
    }

    try {
      await updateField({
        featureType,
        osm_id: actualFeatureId,
        field,
        value: valueToSave,
        tile,
      });

      onFeatureUpdate?.({
        field,
        value: valueToSave,
      });

      handleCancelEdit();
    } catch {
      setLocalError("Не вдалося оновити значення. Спробуйте ще раз.");
    }
  };

  return (
    <Drawer
      title={`Інформація про обʼєкт ${
        featureType && FEATURE_TYPE_TITLES[featureType]
          ? `: ${FEATURE_TYPE_TITLES[featureType]}`
          : ""
      }`}
      open={Boolean(feature)}
      onClose={onClose}
    >
      {feature && (
        <>
          {(localError || error) && (
            <ErrorMessage message={localError || error?.message} />
          )}

          <table className={styles.table}>
            <tbody>
              {rows.map((row) => (
                <SidebarTableRow
                  key={row.field}
                  row={row}
                  editingField={editingField}
                  featureType={featureType}
                  editingValue={editingValue}
                  isUpdating={isUpdating}
                  setEditingValue={setEditingValue}
                  handleConfirmEdit={handleConfirmEdit}
                  handleCancelEdit={handleCancelEdit}
                  handleStartEdit={handleStartEdit}
                />
              ))}
            </tbody>
          </table>
        </>
      )}
    </Drawer>
  );
};

export default Sidebar;
