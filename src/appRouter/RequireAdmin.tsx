import type { ReactNode } from "react";
import { Navigate, useLocation } from "react-router-dom";
import { usePortal } from "../store/portalContext";
import { PATHS } from "./paths";

export function RequireAdmin({ children }: { children: ReactNode }) {
  const { isAdmin } = usePortal();
  const location = useLocation();

  if (!isAdmin) {
    return <Navigate to={PATHS.adminLogin} replace state={{ from: location.pathname }} />;
  }
  return <>{children}</>;
}
