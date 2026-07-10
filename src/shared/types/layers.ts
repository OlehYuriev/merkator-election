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

export type LayerGroup = {
  key: keyof LayerVisibility;
  ids: string[];
  ensure: ((map: maplibregl.Map, visible: boolean) => void) | null;
};
