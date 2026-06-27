// routes/PublicRoute.tsx
import { Navigate, Outlet } from "react-router";

import { paths } from "./config/paths";

import { useAuth } from "@/features/auth/hooks/useAuth";

export const PublicRoute = () => {
  const { isAuthenticated } = useAuth();

  return isAuthenticated ? <Navigate to={paths.home} replace /> : <Outlet />;
};
