import {
  BUILDINGS_HIGHLIGHT_LAYER_ID,
  BUILDINGS_LAYER_ID,
  BUILDINGS_SOURCE_ID,
  ROADS_CASING_LAYER_ID,
  ROADS_HIGHLIGHT_LAYER_ID,
  ROADS_LAYER_ID,
  ROADS_SOURCE_ID,
} from "../config";

import { sensorsLayerGroup } from "@/features/sensors";
import type { LayerGroup } from "@/shared/types";
import { cellTowersLayerGroup } from "@/features/CellTowers";

const sensorVisible = true;
export const LAYER_GROUPS: LayerGroup[] = [
  ...(sensorVisible ? [sensorsLayerGroup] : []),
  cellTowersLayerGroup,
  {
    key: BUILDINGS_SOURCE_ID,
    ids: [BUILDINGS_LAYER_ID, BUILDINGS_HIGHLIGHT_LAYER_ID],
    ensure: null,
  },
  {
    key: ROADS_SOURCE_ID,
    ids: [ROADS_LAYER_ID, ROADS_CASING_LAYER_ID, ROADS_HIGHLIGHT_LAYER_ID],
    ensure: null,
  },
];
