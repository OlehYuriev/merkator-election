import type { MapSourceDataEvent, Map } from "maplibre-gl";
export const waitForSourceLoaded = (sourceId: string, map: Map) =>
  new Promise<void>((resolve) => {
    if (map.isSourceLoaded(sourceId)) {
      resolve();
      return;
    }
    // whait when feature with given osmId will be loaded in the source and rendered on the map

    const onData = (event: MapSourceDataEvent) => {
      if (event.sourceId === sourceId && event.isSourceLoaded) {
        map.off("sourcedata", onData);
        resolve();
      }
    };
    map.on("sourcedata", onData);
  });
