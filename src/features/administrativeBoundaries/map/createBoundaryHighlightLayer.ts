const HIGHLIGHT_SOURCE_ID = "boundary-highlight-source";
const HIGHLIGHT_FILL_ID = "boundary-highlight-fill";
const HIGHLIGHT_LINE_ID = "boundary-highlight-line";

export function createBoundaryHighlightLayer(map: maplibregl.Map) {
  if (map.getSource(HIGHLIGHT_SOURCE_ID)) {
    return;
  }

  map.addSource(HIGHLIGHT_SOURCE_ID, {
    type: "geojson",
    data: {
      type: "FeatureCollection",
      features: [],
    },
  });

  map.addLayer({
    id: HIGHLIGHT_FILL_ID,
    type: "fill",
    source: HIGHLIGHT_SOURCE_ID,
    paint: {
      "fill-color": "#00ff00",
      "fill-opacity": 0.45,
    },
  });

  map.addLayer({
    id: HIGHLIGHT_LINE_ID,
    type: "line",
    source: HIGHLIGHT_SOURCE_ID,
    paint: {
      "line-color": "#00aa00",
      "line-width": 4,
    },
  });
}
