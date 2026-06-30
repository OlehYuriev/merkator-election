import { Button } from "../Button";

import styles from "./Drawer.module.css";

type Props = {
  title: string;
  open: boolean;
  onClose: () => void;
  children: React.ReactNode;
  position?: "left" | "right";
};

export function Drawer({
  open,
  onClose,
  children,
  title,
  position = "left",
}: Props) {
  return (
    <aside
      className={`${styles.drawer}   ${styles[position]} ${open ? styles.open : ""}`}
    >
      {open && (
        <>
          <div className={styles.header}>
            <h2 className={styles.title}>{title}</h2>
            <Button
              variant="dark"
              type="button"
              onClick={onClose}
              aria-label="Закрити панель"
              className={styles.closeButton}
            >
              Закрити
            </Button>
          </div>
          <div className={styles.content}>{children}</div>
        </>
      )}
    </aside>
  );
}
