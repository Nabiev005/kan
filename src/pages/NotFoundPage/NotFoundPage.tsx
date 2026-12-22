import { Link } from "react-router-dom";
import { PATHS } from "../../appRouter/paths";
import styles from "./NotFoundPage.module.css";

export function NotFoundPage() {
  return (
    <section className={`wrap ${styles.box}`}>
      <p className={styles.code}>404</p>
      <h1>Мындай бет жок</h1>
      <p>Шилтеме эскирген же дареги туура эмес жазылган болушу мүмкүн.</p>
      <Link to={PATHS.home} className={styles.btn}>
        Башкы бетке кайтуу
      </Link>
    </section>
  );
}
