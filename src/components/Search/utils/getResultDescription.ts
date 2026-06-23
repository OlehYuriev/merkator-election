import type { SearchMapObject } from "../../../types/map";

export const getResultDescription = (result: SearchMapObject) => {
  const parts = [];

  if (result.highway) {
    parts.push(`Дорога: ${result.highway}`);
  }

  if (result.osm_id !== undefined && result.osm_id !== null) {
    parts.push(`OSM ID: ${result.osm_id}`);
  }

  return parts.join(" · ");
};
