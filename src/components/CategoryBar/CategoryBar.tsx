import type { IconType } from "react-icons";
import {
  FaBullhorn,
  FaMountain,
  FaPhoneAlt,
  FaStore,
} from "react-icons/fa";
import type { PortalPage } from "../../types/portal";
import styles from "./CategoryBar.module.css";

interface CategoryShortcut {
  id: string;
  Icon: IconType;
  title: string;
  subtitle: string;
  targetPage: PortalPage;
}

interface CategoryBarProps {
  onSelectPage: (page: PortalPage) => void;
}

const SHORTCUTS: CategoryShortcut[] = [
  {
    id: "cat-news",
    Icon: FaBullhorn,
    title: "Жаңылыктар",
    subtitle: "Жарыялар жана иш-чаралар",
    targetPage: "news",
  },
  {
    id: "cat-market",
    Icon: FaStore,
    title: "Айыл базар",
    subtitle: "Мал, түшүм, техника, жумуш",
    targetPage: "market",
  },
  {
    id: "cat-contacts",
    Icon: FaPhoneAlt,
    title: "Байланыштар",
    subtitle: "Айыл өкмөтү, мектеп, ФАП",
    targetPage: "contacts",
  },
  {
    id: "cat-about",
    Icon: FaMountain,
    title: "Айыл тууралуу",
    subtitle: "Тарыхы, жери, эли",
    targetPage: "about",
  },
];

export function CategoryBar({ onSelectPage }: CategoryBarProps) {
  return (
    <nav className={`wrap ${styles.wrapper}`} aria-label="Тез өтүү">
      <ul className={styles.list}>
        {SHORTCUTS.map(({ id, Icon, title, subtitle, targetPage }) => (
          <li key={id}>
            <button
              type="button"
              className={styles.item}
              onClick={() => onSelectPage(targetPage)}
            >
              <span className={styles.icon} aria-hidden="true">
                <Icon />
              </span>
              <span className={styles.text}>
                <span className={styles.title}>{title}</span>
                <span className={styles.subtitle}>{subtitle}</span>
              </span>
            </button>
          </li>
        ))}
      </ul>
    </nav>
  );
}
