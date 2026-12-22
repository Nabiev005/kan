import type { PortalPage } from "../../types/portal";
import styles from "./CategoryBar.module.css";

interface CategoryShortcut {
  id: string;
  icon: string;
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
    icon: "📢",
    title: "Жаңылыктар",
    subtitle: "Акыркы кабарлар",
    targetPage: "news",
  },
  {
    id: "cat-market",
    icon: "🛒",
    title: "Айыл базар",
    subtitle: "Сатып алуу/сатуу",
    targetPage: "market",
  },
  {
    id: "cat-edu",
    icon: "🎓",
    title: "Билим берүү",
    subtitle: "Мектеп, Бала бакча",
    targetPage: "about",
  },
  {
    id: "cat-health",
    icon: "➕",
    title: "Саламаттык",
    subtitle: "Медицина кызматтары",
    targetPage: "home",
  },
  {
    id: "cat-tourism",
    icon: "🏔️",
    title: "Туризм",
    subtitle: "Көркөм жерлер",
    targetPage: "about",
  },
];

export function CategoryBar({ onSelectPage }: CategoryBarProps) {
  return (
    <section className={styles.wrapper} aria-label="Тез өтүү бөлүмдөрү">
      <div className={styles.grid}>
        {SHORTCUTS.map((item) => (
          <button
            key={item.id}
            type="button"
            className={styles.card}
            onClick={() => onSelectPage(item.targetPage)}
          >
            <span className={styles.iconBox} aria-hidden="true">
              {item.icon}
            </span>
            <span className={styles.textGroup}>
              <span className={styles.title}>{item.title}</span>
              <span className={styles.subtitle}>{item.subtitle}</span>
            </span>
          </button>
        ))}
      </div>
    </section>
  );
}