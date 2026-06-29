import { Suspense } from "react";
import { Outlet } from "react-router";

import styles from "./AppLayout.module.css";

import { LoadingScreen } from "@/shared/ui/LoadingScreen";
import { UserMenu } from "@/shared/components/UserMenu";

export default function AppLayout() {
  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <UserMenu />
      </header>
      <Suspense fallback={<LoadingScreen />}>
        <Outlet />
      </Suspense>
    </div>
  );
}
