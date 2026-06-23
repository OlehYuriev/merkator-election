import type { InputHTMLAttributes } from "react";
import { Field } from "./Field";
import styles from "./styles.module.css";

type DateFieldProps = {
  label: string;
} & InputHTMLAttributes<HTMLInputElement>;

export function DateField({ label, ...props }: DateFieldProps) {
  return (
    <Field label={label}>
      <input type="date" {...props} className={styles.fieldControl} />
    </Field>
  );
}
