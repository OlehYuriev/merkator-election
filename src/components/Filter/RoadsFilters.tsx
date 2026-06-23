import { type ChangeEvent } from "react";

import type { Roads } from "../../types/filters";
import { SelectField } from "../ui/Field";

import styles from "./Filters.module.css";

const ROAD_REPAIR_OPTIONS = [
  { value: "", label: "Усі" },
  { value: "yes", label: "Ремонтується" },
  { value: "no", label: "Не ремонтується" },
];

const LOADING_OPTIONS = [
  { value: "", label: "Усі рівні" },
  { value: "low_load", label: "Низьке" },
  { value: "medium_load", label: "Середнє" },
  { value: "high_load", label: "Високе" },
];

type Props = {
  values: Omit<Roads, "isVisible">;
  onChange: (e: ChangeEvent<HTMLSelectElement>) => void;
};
export function RoadsFilters({ values, onChange }: Props) {
  return (
    <div className={styles.filterTypeGroup}>
      <SelectField
        label="Ремонт дороги"
        name="roadRepair"
        value={values.roadRepair}
        options={ROAD_REPAIR_OPTIONS}
        onChange={onChange}
      />

      <SelectField
        label="Завантаження"
        name="loading"
        value={values.loading}
        options={LOADING_OPTIONS}
        onChange={onChange}
      />
    </div>
  );
}
