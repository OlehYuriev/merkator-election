import type { MapFeature } from "@/types/geometry";

export type SensorsData = {
  type: "FeatureCollection";
  features: MapFeature[];
};
