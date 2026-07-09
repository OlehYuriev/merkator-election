import { useCallback, useEffect, useRef } from "react";
import type { MapMouseEvent } from "maplibre-gl";
import maplibregl from "maplibre-gl";

import "maplibre-gl/dist/maplibre-gl.css";
import { DEFAULT_MAP_OPTIONS } from "../config";
import { applyLayerGroup, flyToAndFindFeature, lngLatToTile } from "../lib";
import { createMapClickHandler, updateMapCursorOnHover } from "../lib/events";
import { LAYER_GROUPS } from "../layers";

import { useSelectedFeature } from "./useSelectedFeature";
import { useMapFilters } from "./useMapFilters";

import type { SelectedFeature } from "@/shared/types/geometry";
import type { Filters } from "@/shared/types/filters";
import type { MapLibreInitOptions, SearchMapObject } from "@/shared/types/map";
import { useAdministrativeBoundaries } from "@/features/administrativeBoundaries";
import type { LayerVisibility } from "@/shared/types";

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

  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    const run = () => {
      for (const layer of LAYER_GROUPS) {
        applyLayerGroup(map, {
          enabled: layerVisibility[layer.key],
          ids: layer.ids,
          ensure: layer.ensure,
        });
      }
    };

    run();
  }, [layerVisibility]);

  useAdministrativeBoundaries({ mapRef, layerVisibility });
  useMapFilters({
    mapRef,
    filters,
  });

  return {
    mapContainerRef,
    mapRef,
    clearSelectedFeature,
    flyToSearchResult,
  };
};
