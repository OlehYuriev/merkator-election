import { type ChangeEvent } from "react";

import styles from "./Filters.module.css";

import type { Sensors } from "@/shared/types/filters";
import { SelectField } from "@/shared/ui/Select";

const STREET_LAMP_OPTIONS = [
  { value: "", label: "Усі" },
  { value: "yes", label: "Увімкнені" },
  { value: "no", label: "Вимкнені" },
  { value: "broken", label: "Несправні" },
];

type Props = {
  values: Omit<Sensors, "isVisible">;
  onChange: (e: ChangeEvent<HTMLSelectElement>) => void;
};
export function SensorsFilters({ values, onChange }: Props) {
  return (
    <div className={styles.filterTypeGroup}>
      <SelectField
        label="Освітлення"
        name="status"
        value={values.status}
        options={STREET_LAMP_OPTIONS}
        onChange={onChange}
      />
    </div>
  );
}
