import type { IconType } from "react-icons";
import {
  FaBullhorn,
  FaGraduationCap,
  FaMountain,
  FaPlus,
  FaShoppingCart,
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
    subtitle: "Акыркы кабарлар",
    targetPage: "news",
  },
  {
    id: "cat-market",
    Icon: FaShoppingCart,
    title: "Айыл базар",
    subtitle: "Сатып алуу/сатуу",
    targetPage: "market",
  },
  {
    id: "cat-edu",
    Icon: FaGraduationCap,
    title: "Билим берүү",
    subtitle: "Мектеп, Бала бакча",
    targetPage: "about",
  },
  {
    id: "cat-health",
    Icon: FaPlus,
    title: "Саламаттык",
    subtitle: "Медицина кызматтары",
    targetPage: "home",
  },
  {
    id: "cat-tourism",
    Icon: FaMountain,
    title: "Туризм",
    subtitle: "Көркөм жерлер",
    targetPage: "about",
  },
];

export function CategoryBar({ onSelectPage }: CategoryBarProps) {
  return (
    <section className={styles.wrapper} aria-label="Тез өтүү бөлүмдөрү">
      <div className={styles.grid}>
        {SHORTCUTS.map(({ id, Icon, title, subtitle, targetPage }) => (
          <button
            key={id}
            type="button"
            className={styles.card}
            onClick={() => onSelectPage(targetPage)}
          >
            <span className={styles.iconBox} aria-hidden="true">
              <Icon />
            </span>
            <span className={styles.textGroup}>
              <span className={styles.title}>{title}</span>
              <span className={styles.subtitle}>{subtitle}</span>
            </span>
          </button>
        ))}
      </div>
    </section>
  );
}