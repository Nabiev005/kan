import { useId } from "react";
import styles from "./Ornament.module.css";

interface OrnamentProps {
  tone?: "juniper" | "apricot" | "light";
  className?: string;
}

/**
 * Кочкор мүйүз оюм-чийими — шырдактагыдай кайталанган тилке.
 */
export function Ornament({ tone = "juniper", className = "" }: OrnamentProps) {
  const patternId = useId().replace(/:/g, "");

  return (
    <div
      className={`${styles.band} ${styles[tone]} ${className}`}
      aria-hidden="true"
    >
      <svg width="100%" height="100%" preserveAspectRatio="none">
        <defs>
          <pattern
            id={patternId}
            width="56"
            height="28"
            patternUnits="userSpaceOnUse"
          >
            <g className={styles.motif}>
              <path d="M28 6 L34 14 L28 22 L22 14 Z" />
              <path d="M22 14 C15 14 10 10 12 6.5 C13.6 4 17.2 5 16.6 8 C16.2 10 13.4 10 13.4 8" />
              <path d="M22 14 C15 14 10 18 12 21.5 C13.6 24 17.2 23 16.6 20 C16.2 18 13.4 18 13.4 20" />
              <path d="M34 14 C41 14 46 10 44 6.5 C42.4 4 38.8 5 39.4 8 C39.8 10 42.6 10 42.6 8" />
              <path d="M34 14 C41 14 46 18 44 21.5 C42.4 24 38.8 23 39.4 20 C39.8 18 42.6 18 42.6 20" />
              <path d="M0 14 H5 M51 14 H56" />
            </g>
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#${patternId})`} />
      </svg>
    </div>
  );
}
