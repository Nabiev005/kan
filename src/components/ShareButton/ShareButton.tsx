import { FaWhatsapp } from "react-icons/fa";
import styles from "./ShareButton.module.css";

interface ShareButtonProps {
  /** Билдирүүнүн тексти, шилтеме анын аягына кошулат */
  text: string;
  /** Сайттын ичиндеги жол, мисалы /news?open=news-1 */
  path: string;
  label?: string;
  compact?: boolean;
}

function shareUrl(path: string): string {
  return `${window.location.origin}${path}`;
}

export function ShareButton({ text, path, label = "WhatsApp'ка жөнөтүү", compact }: ShareButtonProps) {
  const href = `https://wa.me/?text=${encodeURIComponent(`${text}\n\n${shareUrl(path)}`)}`;
  return (
    <a
      className={compact ? styles.compact : styles.share}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={compact ? label : undefined}
    >
      <FaWhatsapp aria-hidden="true" />
      {!compact && <span>{label}</span>}
    </a>
  );
}
