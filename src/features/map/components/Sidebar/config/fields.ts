import type { FeatureType } from "@/shared/types";

export const FEATURE_MAIN_FIELDS = {
  building: [
    "osm_id",
    "name",
    "street",
    "housenumber",
    "building",
    "height",
    "levels",
    "is_water_supply",
    "is_electricity_supply",
    "is_gas_supply",
    "is_heat_supply",
    "state",
  ],
  road: [
    "osm_id",
    "name",
    "street",
    "is_road_repair",
    "repair_start",
    "repair_end",
    "loading",
  ],
  cellTower: [
    "osm_id",
    "id",
    "name",
    "operator",
    "ref",
    "height_m",
    "ups",
    "type_of_supply",
    "battery_life",
    "is_working",
  ],
  sensor: ["external_id", "id", "status", "name", "sensor_type", "lux"],
  administrativeBoundary: ["osm_id", "name"],
} as const;

export const EDITABLE_FIELDS_BY_TYPE: Record<FeatureType, string[]> = {
  building: [
    "is_water_supply",
    "is_electricity_supply",
    "is_gas_supply",
    "is_heat_supply",
    "state",
  ],
  road: ["is_road_repair", "repair_start", "repair_end", "loading"],
  cellTower: ["ups", "type_of_supply", "battery_life", "is_working"],
  sensor: ["status"],
};

export const BOOLEAN_FIELDS = [
  "is_water_supply",
  "is_electricity_supply",
  "is_gas_supply",
  "is_heat_supply",
  "is_road_repair",
  "ups",
  "is_working",
  "status",
];

export const DATE_TIME_FIELDS = ["repair_start", "repair_end"];

export const NUMBER_FIELDS = ["battery_life"];

export const SELECT_FIELD_OPTIONS = {
  state: [
    { value: "in_service", label: "Справний" },
    { value: "out_of_service", label: "Аварійний" },
    { value: "under_construction", label: "Будується" },
  ],
  loading: [
    { value: "low_load", label: "Низьке" },
    { value: "medium_load", label: "Середнє" },
    { value: "high_load", label: "Високе" },
  ],
  type_of_supply: [
    { value: "solar_pannel", label: "Сонячна панель" },
    { value: "generator", label: "Генератор" },
    { value: "battery", label: "Батарея" },
    { value: "mixed", label: "Змішаний" },
  ],
};
