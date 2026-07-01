import type { Map } from "maplibre-gl";

import { MAP_SERVER_URL } from "../config";
import { loadCustomIconManual } from "../services";

export async function loadCellTowerIcons(map: Map) {
  await new Promise<void>((resolve) => {
    if (map.isStyleLoaded()) {
      resolve();
    } else {
      map.once("style.load", () => resolve());
    }
  });
  const green = await loadCustomIconManual(
    `${MAP_SERVER_URL}/vishka_green.svg`,
  );
  const blue = await loadCustomIconManual(`${MAP_SERVER_URL}/vishka_blue.svg`);
  const yellow = await loadCustomIconManual(
    `${MAP_SERVER_URL}/vishka_yellow.svg`,
  );

  if (!map.hasImage("vishka_green")) {
    map.addImage("vishka_green", green);
  }
  if (!map.hasImage("vishka_blue")) {
    map.addImage("vishka_blue", blue);
  }
  if (!map.hasImage("vishka_yellow")) {
    map.addImage("vishka_yellow", yellow);
  }
}
