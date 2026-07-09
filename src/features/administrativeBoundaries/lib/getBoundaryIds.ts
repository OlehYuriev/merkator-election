import { BOUNDARY_FILL, BOUNDARY_LINE, BOUNDARY_SOURCE } from "../constants";

export function getBoundaryIds(territoryId: number) {
  return {
    sourceId: `${BOUNDARY_SOURCE}${territoryId}`,
    fillLayerId: `${BOUNDARY_FILL}${territoryId}`,
    lineLayerId: `${BOUNDARY_LINE}${territoryId}`,
  };
}
