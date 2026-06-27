import type { FilterSpecification } from "maplibre-gl";

import {
  addDateCondition,
  addEqualsCondition,
  addStringBooleanCondition,
} from "./helpers";

import type { Roads } from "@/shared/types/filters";

export const createRoadsFilter = (
  filters: Roads,
): FilterSpecification | null => {
  // if (!filters?.isVisible) {
  //     return ['==', ['get', 'osm_id'], '__hidden__'];
  // }

  const conditions = ["all"];

  addStringBooleanCondition(conditions, "is_road_repair", filters.roadRepair);
  addDateCondition(conditions, "repair_start", filters.repairStart, ">=");
  addDateCondition(conditions, "repair_end", filters.repairEnd, "<=");
  addEqualsCondition(conditions, "loading", filters.loading);

  return conditions.length > 1 ? (conditions as FilterSpecification) : null;
};
