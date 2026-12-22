import type { ReactNode } from "react";
import type { PortalPage } from "../../types/portal";
import { Ornament } from "../Ornament/Ornament";
import styles from "./PageHeader.module.css";

interface PageHeaderProps {
  title: string;
  intro?: string;
  image: string;
  onGoHome?: (page: PortalPage) => void;
  children?: ReactNode;
}

export function PageHeader({
  title,
  intro,
  image,
  onGoHome,
  children,
}: PageHeaderProps) {
  return (
    <header className={styles.header}>
      <div className={styles.photo} style={{ backgroundImage: `url(${image})` }}>
        <div className={`wrap ${styles.inner}`}>
          <nav aria-label="Сиз турган жер" className={styles.crumbs}>
            <button type="button" onClick={() => onGoHome?.("home")}>
              Башкы бет
            </button>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{title}</span>
          </nav>
          <h1 className={styles.title}>{title}</h1>
          {intro && <p className={styles.intro}>{intro}</p>}
          {children && <div className={styles.actions}>{children}</div>}
        </div>
      </div>
      <Ornament tone="apricot" />
    </header>
  );
}
