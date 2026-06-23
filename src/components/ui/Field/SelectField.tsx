import { Field } from "./Field";
import styles from "./styles.module.css";

type Option = {
  value: string;
  label: string;
};
type SelectFieldProps = {
  options: Option[];
  label?: string;
} & React.SelectHTMLAttributes<HTMLSelectElement>;

export function SelectField({
  label = "",
  options,
  ...props
}: SelectFieldProps) {
  return (
    <Field label={label}>
      <select {...props} className={styles.default}>
        {options.map((option) => (
          <option key={option.value || "all"} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </Field>
  );
}
