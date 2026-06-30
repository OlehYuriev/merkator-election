import { Suspense } from "react";
import { Outlet } from "react-router";

import styles from "./AppLayout.module.css";

import { LoadingScreen } from "@/shared/ui/LoadingScreen";
import { UserMenu } from "@/features/UserMenu";

export default function AppLayout() {
  return (
    <div>
      <header className={styles.header}>
        <UserMenu />
      </header>
      <Suspense fallback={<LoadingScreen />}>
        <Outlet />
      </Suspense>
    </div>
  );
}
