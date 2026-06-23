import type { Geometry, Position } from "geojson";
import type { MapOptions } from "maplibre-gl";

import type { Tile } from "./geometry";

export type MapLibreInitOptions = Omit<MapOptions, "container">;
export interface SearchMapObject {
  housnumber: string;
  lat: number;
  lon: number;
  name: string;
  osm_id: number;
  street: string;
  tile: Tile;
  highway?: string;
  properties?: {
    name?: string;
  };

  center?: Position;
  coordinates?: Position;
  geometry?: Geometry;
  lng?: number | string;
  longitude?: number | string;
  latitude?: number | string;
}
