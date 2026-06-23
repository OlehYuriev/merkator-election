import type { ExpressionSpecification } from "maplibre-gl";

import { normalizeBooleanValue } from "../../utils/formatters";
import type { FormatterInput } from "../../types/formatting";

type Condition = ExpressionSpecification[number];

export const addEqualsCondition = (
  conditions: Condition[],
  fieldName: string,
  value: FormatterInput,
) => {
  if (value === "") return;

  conditions.push(["==", ["get", fieldName], normalizeBooleanValue(value)]);
};

export const addStringBooleanCondition = (
  conditions: Condition[],
  fieldName: string,
  value: FormatterInput,
) => {
  if (value === "") {
    return;
  }

  if (value === "yes") {
    conditions.push([
      "any",
      ["==", ["get", fieldName], true],
      ["==", ["get", fieldName], "true"],
      ["==", ["get", fieldName], "так"],
      ["==", ["get", fieldName], "yes"],
    ]);
    return;
  }

  if (value === "no") {
    conditions.push([
      "any",
      ["==", ["get", fieldName], false],
      ["==", ["get", fieldName], "false"],
      ["==", ["get", fieldName], "ні"],
      ["==", ["get", fieldName], "no"],
    ]);
  }
};
export const addDateCondition = (
  conditions: Condition[],
  fieldName: string,
  value: FormatterInput,
  operator: ">=" | "<=",
) => {
  if (value === "") {
    return;
  }

  conditions.push([operator, ["get", fieldName], value]);
};

export const addNumberCondition = (
  conditions: Condition[],
  fieldName: string,
  value: FormatterInput,
  operator: ">=" | "<=",
) => {
  if (value === "") {
    return;
  }

  const numberValue = Number(value);

  if (Number.isNaN(numberValue)) {
    return;
  }

  conditions.push([
    operator,
    ["to-number", ["get", fieldName], 0],
    numberValue,
  ]);
};
