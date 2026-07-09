import { getBoundaryIds } from "../lib";

import { clearBoundaryHighlight } from "./clearBoundaryHighlight";

import { ACTIVE_FILL_COLOR } from "@/shared/constants";

export function highlightBoundary(map: maplibregl.Map, territoryId: number) {
  clearBoundaryHighlight(map);

  const { fillLayerId } = getBoundaryIds(territoryId);

  map.setPaintProperty(fillLayerId, "fill-color", ACTIVE_FILL_COLOR);
}
