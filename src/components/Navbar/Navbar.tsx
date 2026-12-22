import { useEffect, useRef, useState } from "react";
import { FaBars, FaChevronDown, FaPlus, FaTimes } from "react-icons/fa";
import type {
  PortalPage,
  VillageFilterValue,
  VillageSlug,
} from "../../types/portal";
import { VILLAGES } from "../../data/mockPortalData";
import styles from "./Navbar.module.css";

interface NavbarProps {
  activePage: PortalPage;
  selectedVillage: VillageFilterValue;
  onSelectPage: (page: PortalPage) => void;
  onSelectVillage: (village: VillageFilterValue) => void;
  onPostAd: () => void;
}

const LINKS: { page: PortalPage; label: string }[] = [
  { page: "home", label: "Башкы бет" },
  { page: "news", label: "Жаңылыктар" },
  { page: "market", label: "Айыл базар" },
  { page: "contacts", label: "Байланыштар" },
];

export function Navbar({
  activePage,
  selectedVillage,
  onSelectPage,
  onSelectVillage,
  onPostAd,
}: NavbarProps) {
  const [villagesOpen, setVillagesOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!villagesOpen) return;

    const handleClick = (e: MouseEvent) => {
      if (!dropdownRef.current?.contains(e.target as Node)) {
        setVillagesOpen(false);
      }
    };
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setVillagesOpen(false);
    };

    document.addEventListener("mousedown", handleClick);
    document.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("mousedown", handleClick);
      document.removeEventListener("keydown", handleKey);
    };
  }, [villagesOpen]);

  useEffect(() => {
    if (!menuOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    const handleResize = () => {
      if (window.innerWidth > 960) setMenuOpen(false);
    };
    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", handleKey);
    window.addEventListener("resize", handleResize);
    return () => {
      document.body.style.overflow = overflow;
      document.removeEventListener("keydown", handleKey);
      window.removeEventListener("resize", handleResize);
    };
  }, [menuOpen]);

  const go = (page: PortalPage) => {
    onSelectPage(page);
    setMenuOpen(false);
    setVillagesOpen(false);
  };

  const goVillage = (village: VillageSlug | "all") => {
    onSelectVillage(village);
    go("about");
  };

  return (
    <header className={styles.navbar}>
      <div className={`wrap ${styles.inner}`}>
        <button type="button" className={styles.brand} onClick={() => go("home")}>
          <span className={styles.logoMark} aria-hidden="true">
            <svg viewBox="0 0 40 40" width="40" height="40">
              <circle cx="20" cy="20" r="19" fill="#1F4D3A" />
              <path
                d="M6 29 L15 15 L20 22 L25 13 L34 29 Z"
                fill="#E8A33D"
              />
              <path d="M22 17 L25 13 L28 18 Z" fill="#fff" />
            </svg>
          </span>
          <span className={styles.brandText}>
            <span className={styles.brandTitle}>Кан айылы</span>
            <span className={styles.brandSubtitle}>Алтын-Бешик аймагы</span>
          </span>
        </button>

        <button
          type="button"
          className={styles.menuToggle}
          aria-expanded={menuOpen}
          aria-controls="main-nav"
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          {menuOpen ? <FaTimes aria-hidden="true" /> : <FaBars aria-hidden="true" />}
          <span className="visually-hidden">
            {menuOpen ? "Менюну жабуу" : "Менюну ачуу"}
          </span>
        </button>

        {menuOpen && (
          <div
            className={styles.scrim}
            aria-hidden="true"
            onClick={() => setMenuOpen(false)}
          />
        )}

        <nav
          id="main-nav"
          className={`${styles.nav} ${menuOpen ? styles.navOpen : ""}`}
          aria-label="Негизги меню"
        >
          <button
            type="button"
            className={`${styles.navLink} ${activePage === "home" ? styles.active : ""}`}
            aria-current={activePage === "home" ? "page" : undefined}
            onClick={() => go("home")}
          >
            Башкы бет
          </button>

          <div className={styles.dropdownWrap} ref={dropdownRef}>
            <button
              type="button"
              className={`${styles.navLink} ${activePage === "about" ? styles.active : ""}`}
              aria-expanded={villagesOpen}
              aria-haspopup="true"
              onClick={() => setVillagesOpen((prev) => !prev)}
            >
              <span>Айыл тууралуу</span>
              <FaChevronDown
                className={`${styles.caret} ${villagesOpen ? styles.caretOpen : ""}`}
                aria-hidden="true"
              />
            </button>
            {villagesOpen && (
              <div className={styles.dropdownMenu}>
                <button
                  type="button"
                  className={`${styles.dropdownItem} ${selectedVillage === "all" ? styles.selected : ""}`}
                  onClick={() => goVillage("all")}
                >
                  Үч айыл тең
                </button>
                {VILLAGES.map((v) => (
                  <button
                    key={v.slug}
                    type="button"
                    className={`${styles.dropdownItem} ${selectedVillage === v.slug ? styles.selected : ""}`}
                    onClick={() => goVillage(v.slug)}
                  >
                    {v.name}
                  </button>
                ))}
              </div>
            )}
          </div>

          {LINKS.slice(1).map((link) => (
            <button
              key={link.page}
              type="button"
              className={`${styles.navLink} ${activePage === link.page ? styles.active : ""}`}
              aria-current={activePage === link.page ? "page" : undefined}
              onClick={() => go(link.page)}
            >
              {link.label}
            </button>
          ))}

          <button
            type="button"
            className={styles.postBtn}
            onClick={() => {
              onPostAd();
              setMenuOpen(false);
              setVillagesOpen(false);
            }}
          >
            <FaPlus aria-hidden="true" />
            <span>Жарнама берүү</span>
          </button>
        </nav>
      </div>
    </header>
  );
}
