import { useState } from "react";
import { FaChevronDown, FaMountain, FaSearch } from "react-icons/fa";
import type { PortalPage, VillageSlug } from "../../types/portal";
import { VILLAGES } from "../../data/mockPortalData";
import styles from "./Navbar.module.css";

interface NavbarProps {
  activePage: PortalPage;
  selectedVillage: VillageSlug | "all";
  onSelectPage: (page: PortalPage) => void;
  onSelectVillage: (village: VillageSlug | "all") => void;
  onSearchClick?: () => void;
}

export function Navbar({
  activePage,
  selectedVillage,
  onSelectPage,
  onSelectVillage,
  onSearchClick,
}: NavbarProps) {
  const [lang, setLang] = useState<"KG" | "RU">("KG");
  const [villagesOpen, setVillagesOpen] = useState(false);

  return (
    <header className={styles.navbar}>
      <div className={styles.inner}>
        <button
          type="button"
          className={styles.brand}
          onClick={() => {
            onSelectPage("home");
            setVillagesOpen(false);
          }}
        >
          <FaMountain className={styles.logoMark} aria-hidden="true" />
          <span className={styles.brandText}>
            <span className={styles.brandTitle}>Кан айылы</span>
            <span className={styles.brandSubtitle}>Smart Village</span>
          </span>
        </button>

        <nav className={styles.navLinks} aria-label="Негизги навигация">
          <button
            type="button"
            className={`${styles.navLink} ${activePage === "home" ? styles.active : ""}`}
            onClick={() => onSelectPage("home")}
          >
            Главная
          </button>

          <div className={styles.dropdownWrap}>
            <button
              type="button"
              className={`${styles.navLink} ${activePage === "about" ? styles.active : ""}`}
              onClick={() => setVillagesOpen((prev) => !prev)}
            >
              <span>О селе / Айылдар</span>
              <FaChevronDown className={styles.caretIcon} aria-hidden="true" />
            </button>
            {villagesOpen && (
              <div className={styles.dropdownMenu}>
                <button
                  type="button"
                  className={`${styles.dropdownItem} ${selectedVillage === "all" ? styles.selected : ""}`}
                  onClick={() => {
                    onSelectVillage("all");
                    onSelectPage("about");
                    setVillagesOpen(false);
                  }}
                >
                  Баары (Кан, Сары-Талаа, Тунук-Суу)
                </button>
                {VILLAGES.map((v) => (
                  <button
                    key={v.slug}
                    type="button"
                    className={`${styles.dropdownItem} ${selectedVillage === v.slug ? styles.selected : ""}`}
                    onClick={() => {
                      onSelectVillage(v.slug);
                      onSelectPage("about");
                      setVillagesOpen(false);
                    }}
                  >
                    {v.name}
                  </button>
                ))}
              </div>
            )}
          </div>

          <button
            type="button"
            className={`${styles.navLink} ${activePage === "news" ? styles.active : ""}`}
            onClick={() => onSelectPage("news")}
          >
            Новости
          </button>

          <button
            type="button"
            className={styles.navLink}
            onClick={() => onSelectPage("about")}
          >
            Администрация
          </button>

          <button
            type="button"
            className={`${styles.navLink} ${activePage === "market" ? styles.active : ""}`}
            onClick={() => onSelectPage("market")}
          >
            Услуги
          </button>

          <button
            type="button"
            className={styles.navLink}
            onClick={() => onSelectPage("about")}
          >
            Туризм
          </button>

          <button
            type="button"
            className={styles.navLink}
            onClick={() => onSelectPage("home")}
          >
            Контакты
          </button>
        </nav>

        <div className={styles.actions}>
          <div className={styles.langSwitch}>
            <button
              type="button"
              className={`${styles.langBtn} ${lang === "KG" ? styles.langActive : ""}`}
              onClick={() => setLang("KG")}
            >
              KG
            </button>
            <button
              type="button"
              className={`${styles.langBtn} ${lang === "RU" ? styles.langActive : ""}`}
              onClick={() => setLang("RU")}
            >
              RU
            </button>
          </div>

          <button
            type="button"
            className={styles.searchBtn}
            aria-label="Издөө"
            onClick={onSearchClick}
          >
            <FaSearch aria-hidden="true" />
          </button>
        </div>
      </div>
    </header>
  );
}