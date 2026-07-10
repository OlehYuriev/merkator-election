import { useCallback, useState } from "react";

import { updateFeatureField } from "../api/featuresApi";
import type { UpdateFeatureFieldParams } from "../../../../../shared/types";

export const useUpdateFeatureField = () => {
  const [isUpdating, setIsUpdating] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  const updateField = useCallback(
    async ({
      featureType,
      osm_id,
      field,
      value,
      tile,
    }: UpdateFeatureFieldParams) => {
      setIsUpdating(true);
      setError(null);

      try {
        const result = await updateFeatureField({
          featureType,
          osm_id,
          field,
          value,
          tile,
        });

        return result;
      } catch (updateError) {
        setError(updateError as Error);
        throw updateError;
      } finally {
        setIsUpdating(false);
      }
    },
    [],
  );

  return {
    updateField,
    isUpdating,
    error,
  };
};
