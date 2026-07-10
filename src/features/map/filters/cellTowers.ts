import type { FilterSpecification } from "maplibre-gl";

import type { CellTowers } from "@/shared/types/filters";
import {
  addEqualsCondition,
  addNumberCondition,
  addStringBooleanCondition,
} from "@/shared/map/filters";

export const createCellTowersFilter = (
  filters: CellTowers,
): FilterSpecification | null => {
  // if (filters?.isVisible === false) {
  //     return ['==', ['get', 'osm_id'], '__hidden__'];
  // }

  const conditions = ["all"];

  addStringBooleanCondition(conditions, "ups", filters.ups);
  addEqualsCondition(conditions, "type_of_supply", filters.typeOfSupply);
  addNumberCondition(conditions, "battery_life", filters.batteryLifeFrom, ">=");
  addNumberCondition(conditions, "battery_life", filters.batteryLifeTo, "<=");
  addStringBooleanCondition(conditions, "is_working", filters.isWorking);

  return conditions.length > 1 ? (conditions as FilterSpecification) : null;
};
