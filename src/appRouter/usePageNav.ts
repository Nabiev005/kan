import { useCallback } from "react";
import { useNavigate } from "react-router-dom";
import type { PortalPage } from "../types/portal";
import { PAGE_PATHS } from "./paths";

/** Бөлүмдүн атын URL'ге которуп, ошол бетке өткөрөт. */
export function usePageNav() {
  const navigate = useNavigate();
  return useCallback(
    (page: PortalPage) => navigate(PAGE_PATHS[page]),
    [navigate]
  );
}
