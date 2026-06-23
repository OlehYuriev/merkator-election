import type { ExpressionSpecification, FilterSpecification } from "maplibre-gl";
import type { Feature } from "geojson";

import type { Buildings } from "../../types/filters";
import type { MapFeature } from "../../types/geometry";
import { EMPTY_HIGHLIGHT_FILTER } from "../config";
import { createBuildingsFilter } from "../filters";

export const createBuildingHighlightFilter = (
  osmId: string | null | undefined,
  filters: Buildings,
): FilterSpecification | null => {
  if (osmId === null || osmId === undefined) {
    return EMPTY_HIGHLIGHT_FILTER;
  }

  const baseFilter = createBuildingsFilter(filters) as
    | ["all", ...ExpressionSpecification[]]
    | null;

  if (!baseFilter) {
    return ["==", ["get", "osm_id"], osmId];
  }
  const restConditions = baseFilter.slice(1) as ExpressionSpecification[];

  return ["all", ["==", ["get", "osm_id"], osmId], ...restConditions];
};

export const getFeatureIdentifier = (feature: MapFeature) => {
  if (!feature) {
    return null;
  }
  return (
    feature.properties?.osm_id ?? feature.properties?.id ?? feature.id ?? null
  );
};

export const createFeatureHighlightFilter = (
  feature: Feature | null,
): FilterSpecification => {
  if (!feature) {
    return EMPTY_HIGHLIGHT_FILTER;
  }

  const osmId = feature.properties?.osm_id;

  if (osmId !== null && osmId !== undefined) {
    return ["==", ["get", "osm_id"], osmId];
  }

  if (feature.id !== null && feature.id !== undefined) {
    return ["==", ["id"], feature.id];
  }

  return EMPTY_HIGHLIGHT_FILTER;
};
