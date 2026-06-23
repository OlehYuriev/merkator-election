import {
  BASE_CELL_TOWER_COLOR,
  CELL_TOWER_5G_COLOR,
  CELL_TOWER_LTE_COLOR,
} from "../config";

import { isTruthyExpression } from "./conditions";

export const createCellTowersColorExpression = () => [
  "case",
  isTruthyExpression("has_5g"),
  CELL_TOWER_5G_COLOR,
  isTruthyExpression("has_lte"),
  CELL_TOWER_LTE_COLOR,
  BASE_CELL_TOWER_COLOR,
];
