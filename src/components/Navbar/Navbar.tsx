import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { FaBars, FaChevronDown, FaSearch, FaTimes, FaUserShield } from "react-icons/fa";
import type { PortalPage, VillageSlug } from "../../types/portal";
import { VILLAGES } from "../../data/mockPortalData";
import { LIFE_LINKS, PAGE_PATHS, PATHS } from "../../appRouter/paths";
import { usePageNav } from "../../appRouter/usePageNav";
import { usePortal } from "../../store/portalContext";
import styles from "./Navbar.module.css";
import Logo from "../../assets/images/logo-sm.png";

const LINKS: { page: PortalPage; label: string }[] = [
  { page: "home", label: "Башкы бет" },
  { page: "news", label: "Жаңылыктар" },
  { page: "contacts", label: "Байланыштар" },
];

/** "Айыл турмушу" менюсу: базар биринчи, анан калган бөлүмдөр */
const LIFE_MENU = [
  { page: "market" as PortalPage, label: "Айыл базар", hint: "Сатуу, сатып алуу, жарнама" },
  ...LIFE_LINKS,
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
  const [openMenu, setOpenMenu] = useState<"villages" | "life" | null>(null);
  const villagesOpen = openMenu === "villages";
  const lifeOpen = openMenu === "life";
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!openMenu) return;

    const handleClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (!target.closest(`.${styles.dropdownWrap}`) || !navRef.current?.contains(target)) {
        setOpenMenu(null);
      }
    };
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenMenu(null);
    };

    document.addEventListener("mousedown", handleClick);
    document.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("mousedown", handleClick);
      document.removeEventListener("keydown", handleKey);
    };
  }, [openMenu]);

  const go = (page: PortalPage) => {
    onSelectPage(page);
    setMenuOpen(false);
    setOpenMenu(null);
  };

  const lifeActive = LIFE_MENU.some((l) => l.page === activePage);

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
          ref={navRef}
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

          <div className={styles.dropdownWrap}>
            <button
              type="button"
              className={`${styles.navLink} ${activePage === "about" ? styles.active : ""}`}
              aria-expanded={villagesOpen}
              aria-haspopup="true"
              onClick={() => setOpenMenu((prev) => (prev === "villages" ? null : "villages"))}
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

          <div className={styles.dropdownWrap}>
            <button
              type="button"
              className={`${styles.navLink} ${lifeActive ? styles.active : ""}`}
              aria-expanded={lifeOpen}
              aria-haspopup="true"
              onClick={() => setOpenMenu((prev) => (prev === "life" ? null : "life"))}
            >
              <span>Айыл турмушу</span>
              <FaChevronDown
                className={`${styles.caret} ${lifeOpen ? styles.caretOpen : ""}`}
                aria-hidden="true"
              />
            </button>
            {lifeOpen && (
              <div className={`${styles.dropdownMenu} ${styles.lifeMenu}`}>
                {LIFE_MENU.map((l) => (
                  <button
                    key={l.page}
                    type="button"
                    className={`${styles.dropdownItem} ${activePage === l.page ? styles.selected : ""}`}
                    aria-current={activePage === l.page ? "page" : undefined}
                    onClick={() => go(l.page)}
                  >
                    <span className={styles.itemLabel}>{l.label}</span>
                    <span className={styles.itemHint}>{l.hint}</span>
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
            to={PATHS.search}
            className={`${styles.searchLink} ${activePage === "search" ? styles.searchActive : ""}`}
            aria-label="Сайттан издөө"
            onClick={() => {
              setMenuOpen(false);
              setOpenMenu(null);
            }}
          >
            <FaSearch aria-hidden="true" />
            <span className={styles.searchText}>Издөө</span>
          </Link>

          <Link
            to={isAdmin ? PATHS.admin : PATHS.adminLogin}
            className={styles.postBtn}
            onClick={() => {
              setMenuOpen(false);
              setOpenMenu(null);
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
