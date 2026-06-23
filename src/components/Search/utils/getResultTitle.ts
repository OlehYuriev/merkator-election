import type { SearchMapObject } from "../../../types/map";

export const getResultTitle = (result: SearchMapObject) => {
  if (
    result.name !== undefined &&
    result.name !== null &&
    result.name !== "None" &&
    result.street
  ) {
    return result.name + " (" + result.street + ")";
  }
  return (
    result.properties?.name ||
    result.street ||
    result.name ||
    `OSM ID: ${result.osm_id}` ||
    "Без назви"
  );
};
