import type { Feature, MultiPolygon } from "geojson";

export async function getAdministrativeBoundary(
  territoryId: number,
): Promise<Feature<MultiPolygon>> {
  const response = await fetch(
    `http://100.96.69.118/api/v1/territories/${territoryId}/bounderies`,
  );

  if (!response.ok) {
    throw new Error("Failed to load administrative boundary");
  }

  return response.json();
}
