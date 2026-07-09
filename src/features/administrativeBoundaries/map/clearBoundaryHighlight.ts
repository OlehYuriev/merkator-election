import { BOUNDARY_DEFAULT_FILL_COLOR, BOUNDARY_FILL } from "../constants";

export function clearBoundaryHighlight(map: maplibregl.Map) {
  map.getStyle().layers?.forEach((layer) => {
    if (layer.id.startsWith(BOUNDARY_FILL)) {
      map.setPaintProperty(layer.id, "fill-color", BOUNDARY_DEFAULT_FILL_COLOR);
    }
  });
}
