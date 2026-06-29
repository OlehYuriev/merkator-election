import { createBrowserRouter, Navigate } from "react-router";

import { ProtectedRoute } from "./ProtectedRoute";
import {
  AppLayoutRoute,
  AuthLayoutRoute,
  LoginRoute,
  MapPageRoute,
  ProfileRoute,
} from "./config/lazy";
import { PublicRoute } from "./PublicRoute";
import { paths } from "./config/paths";

export const router = createBrowserRouter([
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
        children: [
          { index: true, element: <MapPageRoute /> },
          {
            path: paths.profile,
            element: <ProfileRoute />,
          },
        ],
      },
    ],
  },
  {
    path: "*",
    element: <Navigate to={paths.home} replace />,
  },
]);
