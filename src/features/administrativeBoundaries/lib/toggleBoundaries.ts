import {
  addAdministrativeBoundary,
  removeAdministrativeBoundaries,
} from "../map";
import type { AdministrativeTerritory } from "../types";

export async function toggleBoundaries(
  territories: AdministrativeTerritory[] | undefined,
  visible: boolean,
  map: maplibregl.Map,
) {
  if (!territories) {
    return;
  }

  if (!visible) {
    territories.forEach(({ osm_id }) => {
      removeAdministrativeBoundaries(map, osm_id);
    });

    return;
  }

  const results = await Promise.allSettled(
    territories.map(({ osm_id }) => addAdministrativeBoundary(map, osm_id)),
  );

  const failed = results.filter((result) => result.status === "rejected");

  if (failed.length > 0) {
    throw new Error(`${failed.length}`);
  }
}
