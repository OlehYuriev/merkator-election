import { Suspense } from "react";
import { Outlet } from "react-router";

import styles from "./AppLayout.module.css";

import { LoadingScreen } from "@/components/ui/LoadingScreen";
import { UserMenu } from "@/components/UserMenu";

export default function AppLayout() {
  return (
    <div>
      <div className={styles.container}>
        <UserMenu />
      </div>
      <Suspense fallback={<LoadingScreen />}>
        <Outlet />
      </Suspense>
    </div>
  );
}
