import { getBoundaryIds } from "../lib";

export function removeAdministrativeBoundaries(
  map: maplibregl.Map,
  territoryId: number,
) {
  const { sourceId, fillLayerId, lineLayerId } = getBoundaryIds(territoryId);
  if (map.getLayer(fillLayerId)) {
    map.removeLayer(fillLayerId);
  }

  if (map.getLayer(lineLayerId)) {
    map.removeLayer(lineLayerId);
  }

  if (map.getSource(sourceId)) {
    map.removeSource(sourceId);
  }
}
