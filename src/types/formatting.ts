export type FeaturePropertyValue = string | number | boolean | null | undefined;

export type DateLike = string | number | Date | null | undefined;

export type NumericLike = string | number | null | undefined;

export type FormatterInput = FeaturePropertyValue | "";

export type FeatureProperties = Record<string, FeaturePropertyValue>;
