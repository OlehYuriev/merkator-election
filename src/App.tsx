import { RouterProvider } from "react-router/dom";

import { useAuth } from "./auth/hooks/useAuth";
import { router } from "./routes/router";
import { LoadingScreen } from "./components/ui/LoadingScreen";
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
