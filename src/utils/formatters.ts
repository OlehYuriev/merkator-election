import type {
  DateLike,
  FeaturePropertyValue,
  FormatterInput,
} from "../types/formatting";

export const normalizeBooleanValue = (
  value: FormatterInput,
): boolean | FormatterInput => {
  if (
    value === true ||
    value === "true" ||
    value === "так" ||
    value === "yes" ||
    value === 1
  ) {
    return true;
  }

  if (
    value === false ||
    value === "false" ||
    value === "ні" ||
    value === "no" ||
    value === 0
  ) {
    return false;
  }

  return value;
};

export const formatBooleanValue = (value: FormatterInput): string => {
  if (
    value === true ||
    value === "true" ||
    value === "так" ||
    value === "yes" ||
    value === 1
  ) {
    return "Так";
  }

  if (
    value === false ||
    value === "false" ||
    value === "ні" ||
    value === "no" ||
    value === 0
  ) {
    return "Ні";
  }

  return "—";
};

export const formatValue = (value: FormatterInput, fallback = "—"): string => {
  if (value === null || value === undefined || value === "") {
    return fallback;
  }

  return String(value);
};

export const formatHeight = (height: FeaturePropertyValue): string => {
  if (height === null || height === undefined || height === "") {
    return "—";
  }

  const numericHeight = Number(height);

  if (Number.isNaN(numericHeight)) {
    return String(height);
  }

  return `${numericHeight} м`;
};

export const formatDateTime = (value: FormatterInput): string => {
  if (value === null || value === undefined || value === "") {
    return "—";
  }

  const date = new Date(value as string | number | Date);

  if (Number.isNaN(date.getTime())) {
    return String(value);
  }

  return date.toLocaleString("uk-UA");
};

export const toDateTimeLocalValue = (value: FormatterInput): string => {
  if (value === null || value === undefined || value === "") {
    return "";
  }

  const date = new Date(value as string | number | Date);

  if (Number.isNaN(date.getTime())) {
    return "";
  }

  const offset = date.getTimezoneOffset();
  const localDate = new Date(date.getTime() - offset * 60 * 1000);

  return localDate.toISOString().slice(0, 16);
};

export const fromDateTimeLocalValue = (value: DateLike | ""): string => {
  if (value === null || value === undefined || value === "") {
    return "";
  }

  return new Date(value).toISOString();
};
