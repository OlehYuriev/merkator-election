import { ProfileInfo } from "./components/ProfileInfo";
import { ProfilePassword } from "./components/ProfilePassword";
import styles from "./Profile.module.css";

export function Profile() {
  return (
    <div className={styles.container}>
      <div className={styles.left}>
        <ProfileInfo />
      </div>
      <div className={styles.right}>
        <ProfilePassword />
      </div>
    </div>
  );
}
