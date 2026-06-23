import type { FeatureType, Tile } from "./geometry";

export type UpdateFeatureFieldParams = {
  featureType: FeatureType;
  osm_id: string;
  field: string;
  value: unknown;
  tile: Tile;
};
