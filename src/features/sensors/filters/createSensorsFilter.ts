import type {
  ExpressionFilterSpecification,
  FilterSpecification,
} from "maplibre-gl";

import type { Sensors } from "@/shared/types/filters";
import { addStringBooleanCondition } from "@/shared/map/filters";

export const createSensorsFilter = (
  filters: Sensors,
): FilterSpecification | null => {
  // if (!filters?.isVisible) {
  //     return ['==', ['get', 'osm_id'], '__hidden__'];
  // }

  const conditions: ExpressionFilterSpecification = ["all"];
  if (filters.status === "broken") {
    conditions.push([
      "all",
      ["==", ["get", "status"], true],
      ["<", ["coalesce", ["get", "lux"], 0], 50],
    ]);
  }
  addStringBooleanCondition(conditions, "status", filters.status);

  return conditions.length > 1 ? (conditions as FilterSpecification) : null;
};
