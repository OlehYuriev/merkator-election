import { Suspense } from "react";
import { Outlet } from "react-router";

import { LoadingScreen } from "@/components/ui/LoadingScreen";

export default function AppLayout() {
  return (
    <div>
      <h1>App Layout</h1>
      <Suspense fallback={<LoadingScreen />}>
        <Outlet />
      </Suspense>
    </div>
  );
}
