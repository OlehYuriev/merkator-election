import { useState } from "react";

import { CommonLayerSettings } from "./CommonLayerSettings";
import { RoadsFilters } from "./RoadsFilters";
import { BuildingsFilters } from "./BuildingsFilters";
import styles from "./Filters.module.css";

import { Button } from "@/shared/ui/Button";
import type {
  Filters,
  FilterType,
  LayerType,
  LayerVisibility,
} from "@/shared/types";
import { SensorsFilters } from "@/features/sensors";
import { CellTowersFilters } from "@/features/CellTowers";

const FILTER_TYPES = [
  { value: "buildings", label: "Будинки" },
  { value: "roads", label: "Дороги" },
  { value: "cellTowers", label: "Башні зв'язку" },
  { value: "sensors", label: "Ліхтарі" },
  { value: "region", label: "Область" },
  { value: "district", label: "Район" },
  { value: "communities", label: "Громади" },
] as const;

type FilterProps = {
  activeFilterType: LayerType;
  filters: Filters;
  onActiveFilterTypeChange: (type: LayerType) => void;
  onChange: (filters: Filters) => void;
  onReset: () => void;
  layerVisibility: LayerVisibility;
  onLayerVisibilityChange: React.Dispatch<
    React.SetStateAction<LayerVisibility>
  >;
};

const Filter = ({
  activeFilterType,
  filters,
  onActiveFilterTypeChange,
  onChange,
  onReset,
  layerVisibility,
  onLayerVisibilityChange,
}: FilterProps) => {
  const [isCollapsed, setIsCollapsed] = useState(true);

  const handleChange = (
    event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
    activeFilterType: FilterType,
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
        <h3 className={styles.title}>Шари</h3>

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
          {FILTER_TYPES.map((filterType) => (
            <div
              key={filterType.value}
              className={`${styles.layerItem} ${
                activeFilterType === filterType.value
                  ? styles.activeLayerItem
                  : ""
              }`}
            >
              <CommonLayerSettings
                values={layerVisibility[filterType.value]}
                onChange={(e) => {
                  const checked = e.target.checked;

                  onLayerVisibilityChange({
                    ...layerVisibility,
                    [filterType.value]: checked,
                  });
                }}
              />
              <Button
                variant={"text"}
                onClick={() => onActiveFilterTypeChange(filterType.value)}
                className={`${styles.layerButton} ${filterType.value === activeFilterType ? styles.active : ""}`}
              >
                {filterType.label}
              </Button>
            </div>
          ))}

          <h3 className={`${styles.title} ${styles.filtersTitle}`}>Фільтри</h3>

          {activeFilterType === "roads" && (
            <RoadsFilters
              values={filters.roads}
              onChange={(e) => handleChange(e, activeFilterType)}
            />
          )}

          {activeFilterType === "buildings" && (
            <BuildingsFilters
              values={filters.buildings}
              onChange={(e) => handleChange(e, activeFilterType)}
            />
          )}

          {activeFilterType === "cellTowers" && (
            <div className={styles.filterTypeGroup}>
              <CellTowersFilters
                values={filters.cellTowers}
                onChange={(e) => handleChange(e, activeFilterType)}
              />
            </div>
          )}

          {activeFilterType === "sensors" && (
            <div className={styles.filterTypeGroup}>
              <SensorsFilters
                values={filters.sensors}
                onChange={(e) => handleChange(e, activeFilterType)}
              />
            </div>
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
