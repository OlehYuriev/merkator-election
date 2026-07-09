import type { Feature, MultiPolygon } from "geojson";

import { getAdministrativeBoundary } from "../api";
import { getBoundaryIds, mercatorToLngLat } from "../lib";
import { BOUNDARY_DEFAULT_FILL_COLOR, BOUNDARY_LINE_COLOR } from "../constants";

export function convertBoundaryCoordinates(
  coordinates: MultiPolygon["coordinates"],
): MultiPolygon["coordinates"] {
  return coordinates.map((polygon) =>
    polygon.map((ring) =>
      ring.map((position) => {
        const [x, y] = position as [number, number];
        return mercatorToLngLat(x, y);
      }),
    ),
  );
}

export async function addAdministrativeBoundary(
  map: maplibregl.Map,
  territoryId: number,
) {
  const { sourceId, fillLayerId, lineLayerId } = getBoundaryIds(territoryId);

  if (map.getSource(sourceId)) {
    return;
  }

  const geojson = await getAdministrativeBoundary(territoryId);
  const convertedGeojson: Feature<MultiPolygon> = {
    ...geojson,
    geometry: {
      ...geojson.geometry,
      coordinates: convertBoundaryCoordinates(geojson.geometry.coordinates),
    },
  };

  map.addSource(sourceId, {
    type: "geojson",
    data: convertedGeojson,
  });

  map.addLayer({
    id: fillLayerId,
    type: "fill",
    source: sourceId,
    paint: {
      "fill-color": BOUNDARY_DEFAULT_FILL_COLOR,
      "fill-opacity": 0.35,
    },
  });

  map.addLayer({
    id: lineLayerId,
    type: "line",
    source: sourceId,
    paint: {
      "line-color": BOUNDARY_LINE_COLOR,
      "line-width": 3,
    },
  });
}
