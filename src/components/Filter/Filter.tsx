import { useState } from "react";

import { Button } from "../ui/Button";
import type { Filters, FilterType } from "../../types/filters";

import { CommonLayerSettings } from "./CommonLayerSettings";
import { RoadsFilters } from "./RoadsFilters";
import { BuildingsFilters } from "./BuildingsFilters";
import { CellTowersFilters } from "./CellTowersFilters";
import styles from "./Filters.module.css";
import { SensorsFilters } from "./SensorFilter";

const FILTER_TYPES = [
  { value: "buildings", label: "Будинки" },
  { value: "roads", label: "Дороги" },
  { value: "cellTowers", label: "Башні зв'язку" },
  { value: "sensors", label: "Ліхтарі" },
] as const;

type FilterProps = {
  activeFilterType: FilterType;
  filters: Filters;
  onActiveFilterTypeChange: (type: FilterType) => void;
  onChange: (filters: Filters) => void;
  onReset: () => void;
};

const Filter = ({
  activeFilterType,
  filters,
  onActiveFilterTypeChange,
  onChange,
  onReset,
}: FilterProps) => {
  const [isCollapsed, setIsCollapsed] = useState(true);

  const handleChange = (
    event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    const target = event.target;

    const value =
      target instanceof HTMLInputElement && target.type === "checkbox"
        ? target.checked
        : target.value;

    onChange({
      ...filters,
      [activeFilterType]: {
        ...filters[activeFilterType],
        [target.name]: value,
      },
    });
  };

  return (
    <section
      className={`map-filter ${styles.mapFilters}`}
      style={{
        width: isCollapsed ? 132 : 320,
        padding: isCollapsed ? "8px 12px" : 16,
      }}
    >
      <div
        className={styles.headerRow}
        style={{
          marginBottom: isCollapsed ? 0 : 12,
        }}
      >
        <h3 className={styles.title}>Фільтри</h3>

        <Button
          onClick={() => setIsCollapsed((currentValue) => !currentValue)}
          aria-label={isCollapsed ? "Розгорнути фільтри" : "Згорнути фільтри"}
          title={isCollapsed ? "Розгорнути фільтри" : "Згорнути фільтри"}
          className={styles.toggleButton}
        >
          {isCollapsed ? "›" : "‹"}
        </Button>
      </div>

      {!isCollapsed && (
        <>
          <div className={styles.filterTypeGroup} style={{ gap: "8px" }}>
            {FILTER_TYPES.map((filterType) => (
              <Button
                key={filterType.value}
                variant={
                  activeFilterType === filterType.value ? "primary" : "default"
                }
                onClick={() => onActiveFilterTypeChange(filterType.value)}
              >
                {filterType.label}
              </Button>
            ))}
          </div>

          <CommonLayerSettings
            values={filters[activeFilterType].isVisible}
            onChange={handleChange}
          />

          {activeFilterType === "roads" && (
            <RoadsFilters values={filters.roads} onChange={handleChange} />
          )}

          {activeFilterType === "buildings" && (
            <BuildingsFilters
              values={filters.buildings}
              onChange={handleChange}
            />
          )}

          {activeFilterType === "cellTowers" && (
            <CellTowersFilters
              values={filters.cellTowers}
              onChange={handleChange}
            />
          )}

          {activeFilterType === "sensors" && (
            <SensorsFilters values={filters.sensors} onChange={handleChange} />
          )}
          <Button onClick={onReset} style={{ width: "100%" }}>
            Скинути фільтри
          </Button>
        </>
      )}
    </section>
  );
};

export default Filter;
