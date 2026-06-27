import type { MapMouseEvent, Map } from "maplibre-gl";

import {
  getBuildingFeatureAtPoint,
  getCellTowerFeatureAtPoint,
  getRoadFeatureAtPoint,
  getSensorFeatureAtPoint,
} from "../query";

export const updateMapCursorOnHover = (event: MapMouseEvent, map: Map) => {
  const cellTowerFeature = getCellTowerFeatureAtPoint(map, event.point);

  if (cellTowerFeature) {
    map.getCanvas().style.cursor = "pointer";
    return;
  }

  const buildingFeature = getBuildingFeatureAtPoint(map, event.point);

  if (buildingFeature) {
    map.getCanvas().style.cursor = "pointer";
    return;
  }

  const sensorFeature = getSensorFeatureAtPoint(map, event.point);

  if (sensorFeature) {
    map.getCanvas().style.cursor = "pointer";
    return;
  }

  const roadFeature = getRoadFeatureAtPoint(map, event.point);

  map.getCanvas().style.cursor = roadFeature ? "pointer" : "";
};
