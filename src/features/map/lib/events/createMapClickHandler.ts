import type { MapMouseEvent, Map } from "maplibre-gl";

import { focusFeature, lngLatToTile } from "../geo";
import { getBuildingFeatureAtPoint, getRoadFeatureAtPoint } from "../query";
import { getFeatureIdentifier } from "../features";
import {
  clearHighlights,
  highlightBuilding,
  highlightRoad,
} from "../highlight";
import type {
  HighlightDeps,
  HighlightDepsWithFilter,
} from "../../types/HighlightDeps";

import type { SelectedFeature } from "@/shared/types/geometry";
import {
  getBoundaryFeature,
  getBoundaryType,
  highlightBoundary,
} from "@/features/administrativeBoundaries";
import {
  getSensorFeatureAtPoint,
  highlightSensor,
  SENSORS_SOURCE_ID,
} from "@/features/sensors";
import { getCellTowerFeatureAtPoint } from "@/features/CellTowers";
import { highlightCellTower } from "@/features/CellTowers/map/highlightCellTower";

type Dependencies = HighlightDeps &
  HighlightDepsWithFilter & {
    map: Map;

    onFeatureClickRef: React.MutableRefObject<
      ((feature: SelectedFeature | null) => void) | null
    >;
  };

export function createMapClickHandler(deps: Dependencies) {
  const {
    map,
    selectedCellTowerFeatureRef,
    selectedBuildingOsmIdRef,
    selectedRoadFeatureRef,
    onFeatureClickRef,
    filtersRef,
  } = deps;

  return (event: MapMouseEvent) => {
    const tile = lngLatToTile(event.lngLat, map.getZoom());

    const cellTowerFeature = getCellTowerFeatureAtPoint(map, event.point);

    if (cellTowerFeature) {
      // selectedCellTowerFeatureRef.current = feature ?? null;
      // selectedBuildingOsmIdRef.current = null;
      // selectedRoadFeatureRef.current = null;
      clearHighlights(map);
      highlightCellTower({
        feature: cellTowerFeature,
        map,
      });
      focusFeature(map, cellTowerFeature);
      onFeatureClickRef.current?.({
        type: "cellTower",
        id: getFeatureIdentifier(cellTowerFeature),
        feature: cellTowerFeature,
        tile,
      });

      return;
    }
    const sensorFeature = getSensorFeatureAtPoint(map, event.point);
    if (sensorFeature) {
      // electedRoadFeatureRef.current = null;
      // selectedBuildingOsmIdRef.current = null;
      // selectedCellTowerFeatureRef.current = null;
      clearHighlights(map);
      highlightSensor({
        feature: sensorFeature,
        map,
      });
      focusFeature(map, sensorFeature);
      onFeatureClickRef.current?.({
        type: SENSORS_SOURCE_ID,
        id: getFeatureIdentifier(sensorFeature),
        feature: sensorFeature,
        tile,
      });

      return;
    }

    const buildingFeature = getBuildingFeatureAtPoint(map, event.point);

    if (buildingFeature) {
      highlightBuilding({
        feature: buildingFeature,
        filtersRef,
        map,
        selectedCellTowerFeatureRef,
        selectedBuildingOsmIdRef,
        selectedRoadFeatureRef,
      });
      focusFeature(map, buildingFeature);
      onFeatureClickRef.current?.({
        type: "building",
        id: getFeatureIdentifier(buildingFeature),
        feature: buildingFeature,
        tile,
      });

      return;
    }

    const roadFeature = getRoadFeatureAtPoint(map, event.point);

    if (roadFeature) {
      highlightRoad({
        feature: roadFeature,
        map,
        selectedCellTowerFeatureRef,
        selectedBuildingOsmIdRef,
        selectedRoadFeatureRef,
      });

      focusFeature(map, roadFeature);
      onFeatureClickRef.current?.({
        type: "road",
        id: getFeatureIdentifier(roadFeature),
        feature: roadFeature,
        tile,
      });

      return;
    }
    const boundaryFeature = getBoundaryFeature(map, event.point);

    if (boundaryFeature) {
      clearHighlights(map);

      highlightBoundary(map, boundaryFeature.properties.osm_id);
      onFeatureClickRef.current?.({
        type: getBoundaryType(boundaryFeature.properties.admin_level),
        id: getFeatureIdentifier(boundaryFeature),
        feature: boundaryFeature,
        tile,
      });
      return;
    }
    clearHighlights(map);
    // clearSelectedFeature();
    onFeatureClickRef.current?.(null);
  };
}
