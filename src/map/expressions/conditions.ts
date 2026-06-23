export const isTruthyExpression = (fieldName: string) => [
  "any",
  ["==", ["get", fieldName], true],
  ["==", ["get", fieldName], "true"],
  ["==", ["get", fieldName], "так"],
  ["==", ["get", fieldName], "yes"],
  ["==", ["get", fieldName], 1],
];

export const isConditionExpression = (...values: string[]) => [
  "in",
  ["get", "state"],
  ["literal", values],
];
