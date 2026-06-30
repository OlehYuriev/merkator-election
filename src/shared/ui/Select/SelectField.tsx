import { Field } from "../Field/Field";

import styles from "./SelectField.module.css";

import type { Size } from "@/shared/types/ui";
import sizesStyle from "@/app/styles/sizes.module.css";
type Option = {
  value: string;
  label: string;
};
type SelectFieldProps = {
  options: Option[];
  label?: string | undefined;
  size?: Size;
} & Omit<React.SelectHTMLAttributes<HTMLSelectElement>, "size">;

export function SelectField({
  label = "",
  size = "sm",
  options,
  ...props
}: SelectFieldProps) {
  return (
    <Field label={label}>
      <select {...props} className={`${styles.select} ${sizesStyle[size]}`}>
        {options.map((option) => (
          <option key={option.value || "all"} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </Field>
  );
}
