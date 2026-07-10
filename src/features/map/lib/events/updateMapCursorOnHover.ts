import type { MapMouseEvent, Map } from "maplibre-gl";

import {
  getBuildingFeatureAtPoint,
  getCellTowerFeatureAtPoint,
  getRoadFeatureAtPoint,
} from "../query";

import { getBoundaryFeature } from "@/features/administrativeBoundaries";
import { getSensorFeatureAtPoint } from "@/features/sensors";

export const updateMapCursorOnHover = (event: MapMouseEvent, map: Map) => {
  const hasInteractiveFeature =
    getCellTowerFeatureAtPoint(map, event.point) ||
    getBuildingFeatureAtPoint(map, event.point) ||
    getSensorFeatureAtPoint(map, event.point) ||
    getBoundaryFeature(map, event.point) ||
    getRoadFeatureAtPoint(map, event.point);

  map.getCanvas().style.cursor = hasInteractiveFeature ? "pointer" : "";
};
