import styles from "./Filters.module.css";

type Props = {
  values: boolean;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
};

export function CommonLayerSettings({ values, onChange }: Props) {
  return (
    <div className={styles.filterTypeGroup}>
      <label className={styles.label}>
        <input
          type="checkbox"
          name="isVisible"
          checked={values}
          onChange={onChange}
        />
        Відображати шар
      </label>
    </div>
  );
}
