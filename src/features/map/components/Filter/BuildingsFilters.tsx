import type { ChangeEvent } from "react";

import { YES_NO_OPTIONS } from "./constants/options";
import styles from "./Filters.module.css";

import type { Buildings } from "@/shared/types/filters";
import { SelectField } from "@/shared/ui/Select";

const CONDITION_OPTIONS = [
  { value: "", label: "Усі стани" },
  { value: "out_of_service", label: "Аварійний" },
  { value: "in_service", label: "Справний" },
  { value: "under_construction", label: "Будується" },
];

type Props = {
  values: Omit<Buildings, "isVisible">;
  onChange: (e: ChangeEvent<HTMLSelectElement>) => void;
};

export function BuildingsFilters({ values, onChange }: Props) {
  return (
    <div className={styles.filterTypeGroup}>
      <SelectField
        label="Електропостачання"
        name="energySupply"
        value={values.energySupply}
        options={YES_NO_OPTIONS}
        onChange={onChange}
      />

      <SelectField
        label="Водопостачання"
        name="waterSupply"
        value={values.waterSupply}
        options={YES_NO_OPTIONS}
        onChange={onChange}
      />

      <SelectField
        label="Газопостачання"
        name="gasSupply"
        value={values.gasSupply}
        options={YES_NO_OPTIONS}
        onChange={onChange}
      />

      <SelectField
        label="Стан будинку"
        name="state"
        value={values.state}
        options={CONDITION_OPTIONS}
        onChange={onChange}
      />
    </div>
  );
}
