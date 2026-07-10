import type { FilterSpecification, Map } from "maplibre-gl";

type LayerGroupConfig = {
  enabled: boolean;
  ids: string[];
  ensure?: ((map: Map, visible: boolean) => void) | null;
};

export function applyLayerGroup(map: Map, config: LayerGroupConfig) {
  config.ensure?.(map, config.enabled);

  const visibility = config.enabled ? "visible" : "none";

  for (const id of config.ids) {
    if (!map.getLayer(id)) continue;

    map.setLayoutProperty(id, "visibility", visibility);
  }
}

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
