import styles from "./Filters.module.css";

type Props = {
  values: boolean;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
};

export function CommonLayerSettings({ values, onChange }: Props) {
  return (
    <input
      type="checkbox"
      name="isVisible"
      checked={values}
      onChange={onChange}
      className={styles.checkbox}
    />
  );
}
