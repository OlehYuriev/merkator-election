import { useCallback, useEffect, useState } from "react";

import Sidebar from "../Sidebar/Sidebar";
import Filter from "../Filter/Filter";
import Search from "../Search/Search";
import { useMapLibreMap } from "../../map/hooks/useMapLibreMap";
import type { FilterType } from "../../types/filters";
import type { SelectedFeature } from "../../types/geometry";
import type { SearchMapObject } from "../../types/map";

import { DEFAULT_FILTERS } from "./constants/filters";
import styles from "./MapContainer.module.css";
import { DEFAULT_LAYER_VISIBILITY } from "./constants/visibleLayers";

import { useMapTiles } from "@/map/hooks";
import { SENSORS_SOURCE_ID } from "@/map/config";

const MapContainer = () => {
  const [selectedFeature, setSelectedFeature] =
    useState<SelectedFeature | null>(null);

  useEffect(() => {
    console.log("Selected feature:", selectedFeature);
  }, [selectedFeature]);

  const [filters, setFilters] = useState(DEFAULT_FILTERS);
  const [layerVisibility, setLayerVisibility] = useState(
    DEFAULT_LAYER_VISIBILITY,
  );
  const [activeFilterType, setActiveFilterType] =
    useState<FilterType>("buildings");

  const handleFeatureClick = useCallback(
    (selectedItem: SelectedFeature | null) => {
      setSelectedFeature(selectedItem);
    },
    [],
  );

  const { mapRef, mapContainerRef, clearSelectedFeature, flyToSearchResult } =
    useMapLibreMap({
      onFeatureClick: handleFeatureClick,
      filters,
      layerVisibility,
    });

  const {
    refreshBuildingsTiles,
    refreshRoadsTiles,
    refreshCellTowersTiles,
    refreshSensorsTiles,
  } = useMapTiles(mapRef);

  const handleFeatureUpdate = useCallback(
    ({ field, value }: { field: string; value: string | number | boolean }) => {
      setSelectedFeature((currentSelectedFeature) => {
        if (!currentSelectedFeature) {
          return currentSelectedFeature;
        }

        return {
          ...currentSelectedFeature,
          feature: {
            ...currentSelectedFeature.feature,
            properties: {
              ...currentSelectedFeature.feature.properties,
              [field]: value,
            },
          },
        };
      });

      if (selectedFeature?.type === "road") {
        refreshRoadsTiles();
        return;
      }

      if (selectedFeature?.type === "cellTower") {
        refreshCellTowersTiles();
        return;
      }

      if (selectedFeature?.type === SENSORS_SOURCE_ID) {
        refreshSensorsTiles();
        return;
      }

      refreshBuildingsTiles();
    },
    [
      refreshBuildingsTiles,
      refreshCellTowersTiles,
      refreshRoadsTiles,
      refreshSensorsTiles,
      selectedFeature?.type,
    ],
  );

  const handleCloseSidebar = useCallback(() => {
    setSelectedFeature(null);
    clearSelectedFeature();
  }, [clearSelectedFeature]);

  const handleResetFilters = useCallback(() => {
    setFilters(DEFAULT_FILTERS);
  }, []);

  const handleSearchSelect = useCallback(
    async (result: SearchMapObject) => {
      const selectedItem = await flyToSearchResult(result);

      if (selectedItem) {
        setSelectedFeature(selectedItem);
        return;
      }

      setSelectedFeature(null);
    },
    [flyToSearchResult],
  );
  return (
    <div className={styles.map}>
      <Sidebar
        feature={selectedFeature?.feature ?? null}
        featureType={selectedFeature?.type ?? null}
        featureId={selectedFeature?.id ?? null}
        tile={selectedFeature?.tile ?? null}
        onClose={handleCloseSidebar}
        onFeatureUpdate={handleFeatureUpdate}
      />
      <Search
        onSelect={handleSearchSelect}
        hasSidebar={Boolean(selectedFeature)}
      />
      <Filter
        activeFilterType={activeFilterType}
        onActiveFilterTypeChange={setActiveFilterType}
        onReset={handleResetFilters}
        filters={filters}
        onChange={setFilters}
        layerVisibility={layerVisibility}
        onLayerVisibilityChange={setLayerVisibility}
      />

      <div
        ref={mapContainerRef}
        style={{
          width: "100vw",
          height: "100vh",
        }}
      />
    </div>
  );
};

export default MapContainer;
