const HIGHLIGHT_SOURCE_ID = "boundary-highlight-source";

export function highlightBoundary(
  map: maplibregl.Map,
  feature: GeoJSON.Feature,
) {
  const source = map.getSource(HIGHLIGHT_SOURCE_ID) as maplibregl.GeoJSONSource;

  source.setData(feature);
}
