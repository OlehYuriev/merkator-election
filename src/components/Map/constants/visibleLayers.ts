export type LayerVisibility = {
  buildings: boolean;
  roads: boolean;
  cellTowers: boolean;
  sensors: boolean;
};

export const DEFAULT_LAYER_VISIBILITY: LayerVisibility = {
  buildings: true,
  roads: true,
  cellTowers: true,
  sensors: true,
};
