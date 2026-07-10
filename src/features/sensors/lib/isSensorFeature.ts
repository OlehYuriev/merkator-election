import { SENSORS_SOURCE_ID } from "../constants";

import type { FeatureType } from "@/shared/types";

export const isSensorFeature = (
  type: FeatureType | null | undefined,
): boolean => type === SENSORS_SOURCE_ID;
