import type { ChangeEvent } from "react";

import styles from "./Filters.module.css";
import { YES_NO_OPTIONS } from "./constants/options";

import type { CellTowers } from "@/shared/types";
import { SelectField } from "@/shared/ui/Select";
import { Input } from "@/shared/ui/input";

const TOWER_SUPPLY_OPTIONS = [
  { value: "", label: "Усі типи" },
  { value: "solar_pannel", label: "Сонячна панель" },
  { value: "generator", label: "Генератор" },
  { value: "battery", label: "Батарея" },
  { value: "mixed", label: "Змішаний" },
];
type Props = {
  values: Omit<CellTowers, "isVisible">;
  onChange: (e: ChangeEvent<HTMLSelectElement | HTMLInputElement>) => void;
};

export function CellTowersFilters({ values, onChange }: Props) {
  return (
    <div className={styles.filterTypeGroup}>
      <SelectField
        label="UPS"
        name="ups"
        value={values.ups}
        options={YES_NO_OPTIONS}
        onChange={onChange}
      />

      <SelectField
        label="Тип постачання енергії"
        name="typeOfSupply"
        value={values.typeOfSupply}
        options={TOWER_SUPPLY_OPTIONS}
        onChange={onChange}
      />

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 8,
        }}
      >
        <Input
          type="number"
          min="0"
          label="Battery life від"
          name="batteryLifeFrom"
          value={values.batteryLifeFrom}
          onChange={onChange}
          placeholder="0"
        />

        <Input
          type="number"
          min="0"
          label="Battery life до"
          name="batteryLifeTo"
          value={values.batteryLifeTo}
          onChange={onChange}
          placeholder="24"
        />
      </div>

      <SelectField
        label="Працює"
        name="isWorking"
        value={values.isWorking}
        options={YES_NO_OPTIONS}
        onChange={onChange}
      />
    </div>
  );
}
