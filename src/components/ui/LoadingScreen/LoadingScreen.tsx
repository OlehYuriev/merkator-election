import styles from "./LoadingScreen.module.css";

export function LoadingScreen() {
  return (
    <div className={styles.container}>
      <div className={styles.spinner} />

      <h2 className={styles.title}>Завантаження</h2>

      <p className={styles.subtitle}>Будь ласка, зачекайте...</p>
    </div>
  );
}
