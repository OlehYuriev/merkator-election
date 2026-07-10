import type { LayerVisibility } from "@/shared/types";

export const BUILDINGS_LAYER_ID = "buildings-3d";
export const BUILDINGS_HIGHLIGHT_LAYER_ID = "buildings-3d-highlight";

export const ROADS_LAYER_ID = "roads";
export const ROADS_CASING_LAYER_ID = "roads-casing";
export const ROADS_HIGHLIGHT_LAYER_ID = "roads-highlight";

export const CELL_TOWERS_HIGHLIGHT_LAYER_ID = "cell-towers-highlight";

export const DEFAULT_LAYER_VISIBILITY: LayerVisibility = {
  buildings: true,
  roads: true,
  cellTowers: false,
  sensors: false,
  district: false,
  communities: false,
  region: false,
};
