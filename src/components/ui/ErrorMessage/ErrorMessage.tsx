import styles from "./ErrorMessage.module.css";
export function ErrorMessage({ message }: { message: string | undefined }) {
  return <span className={styles.error}>{message ?? ""}</span>;
}
