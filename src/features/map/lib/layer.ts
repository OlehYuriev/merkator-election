import type { FilterSpecification, Map } from "maplibre-gl";

export const setLayerVisibility = (
  map: Map,
  layerId: string,
  isVisible: boolean,
) => {
  if (!map.getLayer(layerId)) {
    console.warn(`Layer "${layerId}" not found in the map style.`);
    return;
  }
  map.setLayoutProperty(layerId, "visibility", isVisible ? "visible" : "none");
};

export const setLayerFilter = (
  map: Map,
  layerId: string,
  filter: FilterSpecification | null,
) => {
  if (!map.getLayer(layerId)) {
    return;
  }

  map.setFilter(layerId, filter ?? null);
};
