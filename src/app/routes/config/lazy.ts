import { lazy } from "react";

export const AuthLayoutRoute = lazy(
  () => import("@/app/layout/AuthLayout/AuthLayout"),
);

export const AppLayoutRoute = lazy(
  () => import("@/app/layout/AppLayout/AppLayout"),
);

export const LoginRoute = lazy(() => import("@/pages/Login"));

export const MapPageRoute = lazy(() => import("@/pages/MapPage"));

export const ProfileRoute = lazy(() => import("@/pages/ProfilePage"));
