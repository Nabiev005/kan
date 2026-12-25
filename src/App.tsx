import { RouterProvider } from "react-router-dom";
import { appRouter } from "./appRouter/approuter";
import { PortalProvider } from "./store/PortalProvider";
import { CommunityProvider } from "./store/CommunityProvider";

export default function App() {
  return (
    <PortalProvider>
      <CommunityProvider>
        <RouterProvider router={appRouter} />
      </CommunityProvider>
    </PortalProvider>
  );
}
