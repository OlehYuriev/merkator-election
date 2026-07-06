import { createBrowserRouter, Navigate } from "react-router";

import { ProtectedRoute } from "./ProtectedRoute";
import {
  AppLayoutRoute,
  AuthLayoutRoute,
  LoginRoute,
  MapPageRoute,
} from "./config/lazy";
import { PublicRoute } from "./PublicRoute";
import { paths } from "./config/paths";

export const router = createBrowserRouter(
  [
    {
      element: <PublicRoute />,
      children: [
        {
          element: <AuthLayoutRoute />,
          children: [{ path: paths.auth.login, element: <LoginRoute /> }],
        },
      ],
    },
    {
      element: <ProtectedRoute />,
      children: [
        {
          element: <AppLayoutRoute />,
          children: [{ index: true, element: <MapPageRoute /> }],
        },
      ],
    },
    {
      path: "*",
      element: <Navigate to={paths.home} replace />,
    },
  ],
  {
    basename: import.meta.env.BASE_URL,
  },
);
