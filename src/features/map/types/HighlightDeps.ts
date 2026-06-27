import type { Map } from "maplibre-gl";

import type { MapFeature } from "@/shared/types/geometry";
import type { Filters } from "@/shared/types/filters";

export type HighlightDeps = {
  map: Map;
  selectedCellTowerFeatureRef: React.MutableRefObject<MapFeature | null>;
  selectedBuildingOsmIdRef: React.MutableRefObject<string | null>;
  selectedRoadFeatureRef: React.MutableRefObject<MapFeature | null>;
};

export type HighlightDepsWithFilter = HighlightDeps & {
  filtersRef: React.MutableRefObject<Filters>;
};
