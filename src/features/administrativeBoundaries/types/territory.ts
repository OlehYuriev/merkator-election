export type AdministrativeTerritory = {
  osm_id: number;
  name: string;
  territorial_level: number;
  katotth: string;
  parent_osm_id: number;
  depth: number;
  lon: number;
  lat: number;
};

export type AdministrativeTerritoriesByDepth = Record<
  number,
  AdministrativeTerritory[]
>;
