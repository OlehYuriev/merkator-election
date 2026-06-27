// routes/ProtectedRoute.tsx
import { Navigate, Outlet } from "react-router";

import { paths } from "./config/paths";

import { useAuth } from "@/features/auth/hooks/useAuth";

export const ProtectedRoute = () => {
  const { isAuthenticated } = useAuth();

  return isAuthenticated ? (
    <Outlet />
  ) : (
    <Navigate to={paths.auth.login} replace />
  );
};
