import type { MapMouseEvent, Map } from "maplibre-gl";

import { focusFeature, lngLatToTile } from "../geo";
import {
  getBuildingFeatureAtPoint,
  getCellTowerFeatureAtPoint,
  getRoadFeatureAtPoint,
  getSensorFeatureAtPoint,
} from "../query";
import { getFeatureIdentifier } from "../features";
import {
  highlightBuilding,
  highlightCellTower,
  highlightRoad,
  highlightSensor,
} from "../highlight";
import type {
  HighlightDeps,
  HighlightDepsWithFilter,
} from "../../types/HighlightDeps";
import { SENSORS_SOURCE_ID } from "../../config";

import type { SelectedFeature } from "@/shared/types/geometry";

type Dependencies = HighlightDeps &
  HighlightDepsWithFilter & {
    map: Map;

    onFeatureClickRef: React.MutableRefObject<
      ((feature: SelectedFeature | null) => void) | null
    >;
    clearSelectedFeature: () => void;
  };

export function createMapClickHandler(deps: Dependencies) {
  const {
    map,
    selectedCellTowerFeatureRef,
    selectedBuildingOsmIdRef,
    selectedRoadFeatureRef,
    onFeatureClickRef,
    clearSelectedFeature,
    filtersRef,
  } = deps;

  return (event: MapMouseEvent) => {
    const tile = lngLatToTile(event.lngLat, map.getZoom());
    const cellTowerFeature = getCellTowerFeatureAtPoint(map, event.point);

    if (cellTowerFeature) {
      highlightCellTower({
        feature: cellTowerFeature,
        map,
        selectedCellTowerFeatureRef,
        selectedBuildingOsmIdRef,
        selectedRoadFeatureRef,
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
      highlightSensor({
        feature: sensorFeature,
        map,
        selectedCellTowerFeatureRef,
        selectedBuildingOsmIdRef,
        selectedRoadFeatureRef,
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
    // const boundaryFeature = map
    //   .queryRenderedFeatures(event.point)
    //   .find((feature) => feature.layer.id.startsWith("oblast-boundary-fill-"));

    // if (boundaryFeature) {
    //   console.log(boundaryFeature);
    //   console.log(boundaryFeature.properties);
    //   onFeatureClickRef.current?.({
    //     type: "administrativeBoundary",
    //     id: getFeatureIdentifier(boundaryFeature),
    //     feature: boundaryFeature,
    //     tile,
    //   });
    //   return;
    // }
    clearSelectedFeature();
    onFeatureClickRef.current?.(null);
  };
}
