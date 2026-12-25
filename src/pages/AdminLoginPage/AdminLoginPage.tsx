import { useState, type FormEvent } from "react";
import { Link, Navigate, useLocation, useNavigate } from "react-router-dom";
import { FaArrowLeft, FaEye, FaEyeSlash } from "react-icons/fa";
import { PATHS } from "../../appRouter/paths";
import { usePortal } from "../../store/portalContext";
import { Ornament } from "../../components/Ornament/Ornament";
import Logo from "../../assets/images/logo-sm.png";
import styles from "./AdminLoginPage.module.css";
import { usePageTitle } from "../../utils/usePageTitle";

export function AdminLoginPage() {
  usePageTitle("Админ кирүүсү");
  const { isAdmin, login } = usePortal();
  const navigate = useNavigate();
  const location = useLocation();
  const from = (location.state as { from?: string } | null)?.from ?? PATHS.admin;

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [shake, setShake] = useState(0);

  if (isAdmin) return <Navigate to={PATHS.admin} replace />;

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (login(username, password)) {
      navigate(from, { replace: true });
    } else {
      setError("Колдонуучу аты же сырсөз туура эмес.");
      setShake((n) => n + 1);
    }
  };

  return (
    <div className={styles.page}>
      <div className={styles.card} key={shake} data-shake={shake > 0 || undefined}>
        <Ornament tone="apricot" />
        <div className={styles.body}>
          <img src={Logo} alt="" className={styles.logo} />
          <h1 className={styles.title}>Башкаруу панелине кирүү</h1>
          <p className={styles.lead}>
            Жаңылык жана жарыя кошуу айыл өкмөтүнүн кызматкерлери үчүн гана.
          </p>

          <form onSubmit={handleSubmit} className={styles.form} noValidate>
            <label className={styles.field}>
              <span>Колдонуучу аты</span>
              <input
                type="text"
                autoComplete="username"
                value={username}
                onChange={(e) => {
                  setUsername(e.target.value);
                  setError("");
                }}
                required
              />
            </label>
            <label className={styles.field}>
              <span>Сырсөз</span>
              <span className={styles.passWrap}>
                <input
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  value={password}
                  aria-invalid={Boolean(error)}
                  aria-describedby={error ? "login-error" : undefined}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    setError("");
                  }}
                  required
                />
                <button
                  type="button"
                  className={styles.eye}
                  onClick={() => setShowPassword((v) => !v)}
                  aria-label={showPassword ? "Сырсөздү жашыруу" : "Сырсөздү көрсөтүү"}
                >
                  {showPassword ? <FaEyeSlash aria-hidden="true" /> : <FaEye aria-hidden="true" />}
                </button>
              </span>
            </label>

            {error && (
              <p id="login-error" className={styles.error} role="alert">
                {error}
              </p>
            )}

            <button type="submit" className={styles.submit}>
              Кирүү
            </button>
          </form>

          <Link to={PATHS.home} className={styles.back}>
            <FaArrowLeft aria-hidden="true" />
            Сайтка кайтуу
          </Link>
        </div>
      </div>
    </div>
  );
}
