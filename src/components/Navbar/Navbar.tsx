import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { FaBars, FaChevronDown, FaTimes, FaUserShield } from "react-icons/fa";
import type { PortalPage, VillageSlug } from "../../types/portal";
import { VILLAGES } from "../../data/mockPortalData";
import { PAGE_PATHS, PATHS } from "../../appRouter/paths";
import { usePageNav } from "../../appRouter/usePageNav";
import { usePortal } from "../../store/portalContext";
import styles from "./Navbar.module.css";
import Logo from "../../assets/images/logo.png";

const LINKS: { page: PortalPage; label: string }[] = [
  { page: "home", label: "Башкы бет" },
  { page: "news", label: "Жаңылыктар" },
  { page: "market", label: "Айыл базар" },
  { page: "contacts", label: "Байланыштар" },
];

function pageFromPath(pathname: string): PortalPage {
  const entry = (Object.entries(PAGE_PATHS) as [PortalPage, string][]).find(
    ([page, path]) => page !== "home" && pathname.startsWith(path)
  );
  return entry ? entry[0] : "home";
}

export function Navbar() {
  const { pathname } = useLocation();
  const activePage = pageFromPath(pathname);
  const onSelectPage = usePageNav();
  const { selectedVillage, setSelectedVillage: onSelectVillage, isAdmin } = usePortal();
  const [villagesOpen, setVillagesOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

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
    <header className={`${styles.navbar} ${scrolled ? styles.scrolled : ""}`}>
      <div className={`wrap ${styles.inner}`}>
        <button
          type="button"
          className={styles.brand}
          onClick={() => go("home")}
        >
          <span className={styles.logoMark}>
            <img src={Logo} alt="" className={styles.logoImage} />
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
          {menuOpen ? (
            <FaTimes aria-hidden="true" />
          ) : (
            <FaBars aria-hidden="true" />
          )}
          <span className="visually-hidden">Менюну ачуу</span>
        </button>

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

          <Link
            to={isAdmin ? PATHS.admin : PATHS.adminLogin}
            className={styles.postBtn}
            onClick={() => {
              setMenuOpen(false);
              setVillagesOpen(false);
            }}
          >
            <FaUserShield aria-hidden="true" />
            <span>{isAdmin ? "Башкаруу" : "Кирүү"}</span>
          </Link>
        </nav>
      </div>
    </header>
  );
}
