import styles from "./styles.module.css";
type FieldProps = {
  label?: string | undefined;
  children: React.ReactNode;
};

export function Field({ label, children }: FieldProps) {
  return (
    <label style={{ width: "100%" }}>
      {label && <span className={styles.label}>{label}</span>}
      {children}
    </label>
  );
}
