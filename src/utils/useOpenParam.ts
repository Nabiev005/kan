import { useCallback } from "react";
import { useSearchParams } from "react-router-dom";

/**
 * URL'деги ?open=<id> параметри. Бөлүшүлгөн шилтеме ачылганда ошол
 * жаңылык же жарнама дароо ачылып турат.
 */
export function useOpenParam(): [string | null, (id: string | null) => void] {
  const [params, setParams] = useSearchParams();
  const openId = params.get("open");
  const setOpenId = useCallback(
    (id: string | null) =>
      setParams(
        (prev) => {
          const next = new URLSearchParams(prev);
          if (id) next.set("open", id);
          else next.delete("open");
          return next;
        },
        { replace: true, preventScrollReset: true }
      ),
    [setParams]
  );
  return [openId, setOpenId];
}
