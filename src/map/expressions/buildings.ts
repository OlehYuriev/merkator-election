import {
  BASE_BUILDING_COLOR,
  BUILDING_CONSTRUCTION_COLOR,
  BUILDING_EMERGENCY_COLOR,
  BUILDING_ENERGY_COLOR,
} from "../config";

import { isConditionExpression, isTruthyExpression } from "./conditions";

export const createBuildingsColorExpression = () => [
  "case",
  isConditionExpression("out_of_service", "аварійний"),
  BUILDING_EMERGENCY_COLOR,

  isConditionExpression("under_construction", "будується"),
  BUILDING_CONSTRUCTION_COLOR,

  [
    "all",
    isConditionExpression("in_service", "справний"),
    isTruthyExpression("is_electricity_supply"),
  ],
  BUILDING_ENERGY_COLOR,
  BASE_BUILDING_COLOR,
];
