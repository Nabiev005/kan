import { Link, Outlet, useNavigate } from "react-router-dom";
import { FaExternalLinkAlt, FaSignOutAlt } from "react-icons/fa";
import { PATHS } from "../../appRouter/paths";
import { usePortal } from "../../store/portalContext";
import { Ornament } from "../../components/Ornament/Ornament";
import Logo from "../../assets/images/logo-sm.png";
import styles from "./AdminLayout.module.css";

export function AdminLayout() {
  const { logout } = usePortal();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate(PATHS.home);
  };

  return (
    <div className={styles.shell}>
      <header className={styles.bar}>
        <div className={`wrap ${styles.barInner}`}>
          <Link to={PATHS.admin} className={styles.brand}>
            <img src={Logo} alt="" className={styles.logo} />
            <span>
              <strong>Кан айылы</strong>
              <small>Башкаруу панели</small>
            </span>
          </Link>
          <div className={styles.actions}>
            <Link to={PATHS.home} className={styles.ghost} aria-label="Сайтты көрүү">
              <FaExternalLinkAlt aria-hidden="true" />
              <span>Сайтты көрүү</span>
            </Link>
            <button
              type="button"
              className={styles.logout}
              onClick={handleLogout}
              aria-label="Чыгуу"
            >
              <FaSignOutAlt aria-hidden="true" />
              <span>Чыгуу</span>
            </button>
          </div>
        </div>
        <Ornament tone="apricot" />
      </header>
      <main className={`wrap ${styles.main}`}>
        <Outlet />
      </main>
    </div>
  );
}
