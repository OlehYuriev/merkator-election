import type { Map } from "maplibre-gl";

export function waitForStyleLoaded(map: Map): Promise<void> {
  return new Promise((resolve) => {
    if (map.isStyleLoaded()) {
      resolve();
    } else {
      map.once("style.load", resolve);
    }
  });
}
