import { RouterProvider } from "react-router/dom";

import { useAuth } from "../features/auth/hooks/useAuth";
import { LoadingScreen } from "../shared/ui/LoadingScreen";

import { router } from "./routes/router";
import { ToasterProvider } from "./providers";
function App() {
  const { isLoading } = useAuth();

  if (isLoading) return <LoadingScreen />;

  return (
    <>
      <ToasterProvider />
      <RouterProvider router={router} />
    </>
  );
}

export default App;
