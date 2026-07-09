import type { Feature } from "geojson";

export type FeatureType =
  | "road"
  | "building"
  | "cellTower"
  | "sensor"
  | "district"
  | "communities"
  | "region";

export type ApiTile = {
  x: number;
  y: number;
  z: number;
};

export type Coordinates = { lat: number; lng: number };
export type Tile = ApiTile;
export type MapFeature = Feature;

export interface SelectedFeature {
  id: string | number;
  type: FeatureType;
  feature: MapFeature;
  tile?: Tile;
}
