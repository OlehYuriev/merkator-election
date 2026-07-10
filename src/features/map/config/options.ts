import { MAP_SERVER_URL } from "@/shared/constants";
import type { MapLibreInitOptions } from "@/shared/types/map";

export const DEFAULT_MAP_OPTIONS: MapLibreInitOptions = {
  style: `${MAP_SERVER_URL}style.json`,
  center: [30.743444, 46.485722],
  zoom: 15,
  pitch: 60,
  bearing: -30,
};

// "https://tiles.openfreemap.org/styles/liberty"
// `${MAP_SERVER_URL}/style.json`
