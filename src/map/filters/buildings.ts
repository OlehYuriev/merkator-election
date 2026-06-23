import type { FilterSpecification } from "maplibre-gl";

import type { Buildings } from "../../types/filters";

import { addEqualsCondition, addStringBooleanCondition } from "./helpers";

export const createBuildingsFilter = (
  filters: Buildings,
): FilterSpecification | null => {
  // if (!filters?.isVisible) {
  //     return ['==', ['get', 'osm_id'], '__hidden__'];
  // }

  const conditions = ["all"];

  addStringBooleanCondition(
    conditions,
    "is_electricity_supply",
    filters.energySupply,
  );
  addStringBooleanCondition(conditions, "is_water_supply", filters.waterSupply);
  addStringBooleanCondition(conditions, "is_gas_supply", filters.gasSupply);
  addEqualsCondition(conditions, "state", filters.state);

  return conditions.length > 1 ? (conditions as FilterSpecification) : null;
};
