import { useEffect, useState } from "react";

import type { AdministrativeTerritoriesByDepth } from "../types/territory";
import { toggleBoundaries } from "../lib/toggleBoundaries";
import { getTerritories } from "../api/getTerritories";

import type { LayerVisibility } from "@/shared/types";
import { notify } from "@/shared/utils";

type Pops = {
  mapRef: React.RefObject<maplibregl.Map | null>;
  layerVisibility: LayerVisibility;
};
export function useAdministrativeBoundaries({ mapRef, layerVisibility }: Pops) {
  const [territories, setTerritories] =
    useState<AdministrativeTerritoriesByDepth>({});

  useEffect(() => {
    const loadTerritories = async () => {
      const data = await getTerritories();
      const group = data.reduce<AdministrativeTerritoriesByDepth>(
        (acc, item) => {
          let territories = acc[item.depth];

          if (!territories) {
            territories = [];
            acc[item.depth] = territories;
          }

          territories.push(item);

          return acc;
        },
        {},
      );
      setTerritories(group);
    };

    loadTerritories();
  }, []);

  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    const updateBoundaries = async () => {
      try {
        const layers = [
          { depth: 0, visible: layerVisibility.region },
          { depth: 1, visible: layerVisibility.district },
          { depth: 2, visible: layerVisibility.communities },
        ];

        for (const { depth, visible } of layers) {
          await toggleBoundaries(territories[depth], visible, map);
        }
      } catch (error) {
        console.error(error);

        if (error instanceof Error) {
          notify.error(
            `Не вдалося завантажити ${error.message} адміністративні межі.`,
          );
        } else {
          notify.error("Не вдалося завантажити адміністративні межі.");
        }
      }
    };

    updateBoundaries();
  }, [layerVisibility, mapRef, territories]);
}
