import type { MapFeature } from "@/shared/types/geometry";

export type SensorsData = {
  type: "FeatureCollection";
  features: MapFeature[];
};
