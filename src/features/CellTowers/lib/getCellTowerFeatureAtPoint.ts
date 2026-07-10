import type { Map, Point } from "maplibre-gl";

import { getFeatureAtPoint } from "@/shared/utils";

export const CELL_TOWER_CLICK_TOLERANCE_PX = -8;

export const getCellTowerFeatureAtPoint = (map: Map, point: Point) => {
  return getFeatureAtPoint(
    map,
    point,
    "cell-towers-icon",
    CELL_TOWER_CLICK_TOLERANCE_PX,
  );
};
