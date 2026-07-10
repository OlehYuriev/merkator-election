import { useCallback, useEffect, useState } from "react";

import Sidebar from "../Sidebar/Sidebar";
import Filter from "../Filter/Filter";
import Search from "../Search/Search";
import { useMapLibreMap, useMapTiles } from "../../hooks";
import { DEFAULT_LAYER_VISIBILITY } from "../../config";
import { clearHighlights } from "../../lib/highlight";

import { DEFAULT_FILTERS } from "./constants/filters";
import styles from "./MapContainer.module.css";

import type { SelectedFeature } from "@/shared/types/geometry";
import type { SearchMapObject } from "@/shared/types/map";
import type { LayerType } from "@/shared/types";
import { isSensorFeature, refreshSensorsTiles } from "@/features/sensors";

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
    useState<LayerType>("buildings");

  const handleFeatureClick = useCallback(
    (selectedItem: SelectedFeature | null) => {
      setSelectedFeature(selectedItem);
    },
    [],
  );

  const { mapRef, mapContainerRef, flyToSearchResult } = useMapLibreMap({
    onFeatureClick: handleFeatureClick,
    filters,
    layerVisibility,
  });

  const { refreshBuildingsTiles, refreshRoadsTiles, refreshCellTowersTiles } =
    useMapTiles(mapRef);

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

      if (isSensorFeature(selectedFeature?.type)) {
        refreshSensorsTiles(mapRef.current);
        return;
      }

      refreshBuildingsTiles();
    },
    [
      mapRef,
      refreshBuildingsTiles,
      refreshCellTowersTiles,
      refreshRoadsTiles,
      selectedFeature?.type,
    ],
  );

  const handleCloseSidebar = useCallback(() => {
    setSelectedFeature(null);
    // clearSelectedFeature();
    const map = mapRef.current;

    if (!map) {
      return;
    }

    clearHighlights(map);
  }, [mapRef]);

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
