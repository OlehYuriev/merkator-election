import { Suspense } from "react";
import { Outlet } from "react-router";

import styles from "./AuthLayout.module.css";

import { LoadingScreen } from "@/components/ui/LoadingScreen";

export default function AuthLayout() {
  return (
    <div className={styles.wrapper}>
      <div className={styles.card}>
        <Suspense fallback={<LoadingScreen />}>
          <Outlet />
        </Suspense>
      </div>
    </div>
  );
}
