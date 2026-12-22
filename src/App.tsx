import { RouterProvider } from "react-router-dom";
import { appRouter } from "./appRouter/approuter";
import { PortalProvider } from "./store/PortalProvider";

export function App() {
  return (
    <PortalProvider>
      <RouterProvider router={appRouter} />
    </PortalProvider>
  );
}

export default App;
