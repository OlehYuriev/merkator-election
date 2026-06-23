import type { Map } from "maplibre-gl";

import type { MapFeature } from "@/types/geometry";
import type { Filters } from "@/types/filters";

export type HighlightDeps = {
  map: Map;
  selectedCellTowerFeatureRef: React.MutableRefObject<MapFeature | null>;
  selectedBuildingOsmIdRef: React.MutableRefObject<string | null>;
  selectedRoadFeatureRef: React.MutableRefObject<MapFeature | null>;
};

export type HighlightDepsWithFilter = HighlightDeps & {
  filtersRef: React.MutableRefObject<Filters>;
};
