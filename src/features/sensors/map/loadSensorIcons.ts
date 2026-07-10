import type { Map } from "maplibre-gl";

import {
  STREET_LIGHT_BLUE,
  STREET_LIGHT_GREEN,
  STREET_LIGHT_READ,
  STREET_LIGHT_YELLOW,
} from "../constants";

import { MAP_SERVER_URL } from "@/shared/constants";
import { loadCustomIconManual } from "@/shared/services";

export async function loadSensorIcons(map: Map) {
  if (!map) return;

  const [active, inactive, highlight, broken] = await Promise.all([
    loadCustomIconManual(`${MAP_SERVER_URL}street-light_green.svg`),
    loadCustomIconManual(`${MAP_SERVER_URL}street-light_blue.svg`),
    loadCustomIconManual(`${MAP_SERVER_URL}street-light_yellow.svg`),
    loadCustomIconManual(`${MAP_SERVER_URL}street-light_read.svg`),
  ]);

  if (!map.hasImage(STREET_LIGHT_GREEN))
    map.addImage(STREET_LIGHT_GREEN, active);
  if (!map.hasImage(STREET_LIGHT_BLUE))
    map.addImage(STREET_LIGHT_BLUE, inactive);
  if (!map.hasImage(STREET_LIGHT_YELLOW))
    map.addImage(STREET_LIGHT_YELLOW, highlight);
  if (!map.hasImage(STREET_LIGHT_READ)) map.addImage(STREET_LIGHT_READ, broken);
}
