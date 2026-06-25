import { useCallback, useEffect, useRef } from "react";
import type { MapMouseEvent } from "maplibre-gl";
import maplibregl from "maplibre-gl";

import "maplibre-gl/dist/maplibre-gl.css";
import { DEFAULT_MAP_OPTIONS } from "../config";
import {
  addTerrain,
  flyToAndFindFeature,
  lngLatToTile,
  loadCellTowerIcons,
} from "../lib";
import type { SelectedFeature } from "../../types/geometry";
import type { Filters } from "../../types/filters";

import type { MapLibreInitOptions, SearchMapObject } from "@/types/map";
import {
  createMapClickHandler,
  updateMapCursorOnHover,
} from "@/map/lib/events";
import { addCellTowersLayers, addSensorsLayers } from "@/map/layers";
import { useMapFilters, useSelectedFeature } from "@/map/hooks";
import type { LayerVisibility } from "@/components/Map/constants/visibleLayers";

type UseMapLibreMapProps = {
  onFeatureClick?: (feature: SelectedFeature | null) => void;
  filters: Filters;
  mapOptions?: MapLibreInitOptions;
  layerVisibility: LayerVisibility;
};
type OnFeatureClick = (feature: SelectedFeature | null) => void;

export const useMapLibreMap = ({
  onFeatureClick,
  filters,
  layerVisibility,
  mapOptions = DEFAULT_MAP_OPTIONS,
}: UseMapLibreMapProps) => {
  const mapContainerRef = useRef(null);
  const mapRef = useRef<maplibregl.Map | null>(null);

  const filtersRef = useRef<Filters>(filters);

  const onFeatureClickRef = useRef<OnFeatureClick | null>(
    onFeatureClick ?? null,
  );
  useEffect(() => {
    filtersRef.current = filters;
  }, [filters]);

  useEffect(() => {
    onFeatureClickRef.current = onFeatureClick ?? null;
  }, [onFeatureClick]);

  const {
    selectedBuildingOsmIdRef,
    selectedRoadFeatureRef,
    selectedCellTowerFeatureRef,
    selectBuildingFeature,
    clearSelectedFeature,
  } = useSelectedFeature(mapRef, filtersRef);

  const flyToSearchResult = useCallback(
    async (result: SearchMapObject) => {
      const map = mapRef.current;
      if (!map) return null;
      const res = await flyToAndFindFeature(map, result);
      if (!res) return null;

      const { feature, coordinates } = res;

      if (!feature) {
        return null;
      }

      selectBuildingFeature(feature);

      return {
        type: "building" as const,
        id: feature.properties?.osm_id ?? feature.id ?? result.osm_id,
        feature,
        tile: lngLatToTile(
          {
            lng: coordinates[0],
            lat: coordinates[1],
          },
          map.getZoom(),
        ),
      };
    },
    [selectBuildingFeature],
  );

  useEffect(() => {
    if (mapRef.current || !mapContainerRef.current) {
      return;
    }

    const map = new maplibregl.Map({
      container: mapContainerRef.current,
      fadeDuration: 0,
      maxZoom: 17,
      ...mapOptions,
    });

    mapRef.current = map;

    map.addControl(new maplibregl.NavigationControl(), "bottom-left");

    const handleMapClick = createMapClickHandler({
      map,
      selectedCellTowerFeatureRef,
      selectedBuildingOsmIdRef,
      selectedRoadFeatureRef,
      filtersRef,
      onFeatureClickRef,
      clearSelectedFeature,
    });

    const handleMapMouseMove = (event: MapMouseEvent) => {
      updateMapCursorOnHover(event, map);
    };

    map.on("click", handleMapClick);
    map.on("mousemove", handleMapMouseMove);

    map.once("load", async () => {
      try {
        map.addSource("trees", {
          type: "geojson",
          data: {
            type: "FeatureCollection",
            features: [
              {
                type: "Feature",
                geometry: {
                  type: "Point",
                  coordinates: [30.743, 46.485],
                },
                properties: {},
              },
            ],
          },
        });
        addTerrain(map);
        loadCellTowerIcons(map);
        addCellTowersLayers(map);

        addSensorsLayers(map);
      } catch (error) {
        console.error(
          "CRITICAL CATCH:",
          error instanceof Error ? error.message : error,
        );
      }
    });

    return () => {
      map.off("click", handleMapClick);
      map.off("mousemove", handleMapMouseMove);

      map.remove();
      mapRef.current = null;
    };
  }, [
    clearSelectedFeature,
    mapOptions,
    selectedBuildingOsmIdRef,
    selectedCellTowerFeatureRef,
    selectedRoadFeatureRef,
  ]);

  useMapFilters({
    mapRef,
    filters,
    layerVisibility,
  });

  return {
    mapContainerRef,
    mapRef,
    clearSelectedFeature,
    flyToSearchResult,
  };
};
