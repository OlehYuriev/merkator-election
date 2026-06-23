import { Suspense } from "react";
import { Outlet } from "react-router";

import { LoadingScreen } from "@/components/ui/LoadingScreen";

export default function AppLayout() {
  return (
    <div>
      <Suspense fallback={<LoadingScreen />}>
        <Outlet />
      </Suspense>
    </div>
  );
}
