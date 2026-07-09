export type LayerVisibility = {
  buildings: boolean;
  roads: boolean;
  cellTowers: boolean;
  sensors: boolean;
  district: boolean;
  communities: boolean;
  region: boolean;
};

export type LayerType = keyof LayerVisibility;
