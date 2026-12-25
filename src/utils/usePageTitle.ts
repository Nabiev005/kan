import { useEffect } from "react";

const SITE = "Кан айылы";

/** Браузердин өтмөгүндөгү аталышты бетке жараша өзгөртөт */
export function usePageTitle(title?: string) {
  useEffect(() => {
    document.title = title ? `${title} | ${SITE}` : `${SITE}: жамааттык портал`;
  }, [title]);
}
