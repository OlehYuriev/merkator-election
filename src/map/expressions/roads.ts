import { BASE_ROAD_COLOR, ROAD_REPAIR_COLOR } from "../config";

import { isTruthyExpression } from "./conditions";

export const createRoadsColorExpression = () => [
  "case",
  isTruthyExpression("is_road_repair"),
  ROAD_REPAIR_COLOR,
  BASE_ROAD_COLOR,
];
