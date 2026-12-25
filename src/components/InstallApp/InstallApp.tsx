import { useState } from "react";
import { FaMobileAlt, FaWifi } from "react-icons/fa";
import { useInstallPrompt, useOnline } from "../../utils/pwa";
import styles from "./InstallApp.module.css";

/** Футердеги "Телефонго орнотуу" баскычы */
export function InstallApp() {
  const { canInstall, installed, isIos, install } = useInstallPrompt();
  const [showIosHint, setShowIosHint] = useState(false);

  if (installed) return null;

  if (canInstall) {
    return (
      <button type="button" className={styles.btn} onClick={install}>
        <FaMobileAlt aria-hidden="true" />
        <span>Телефонго колдонмо катары орнотуу</span>
      </button>
    );
  }

  if (isIos) {
    return (
      <div>
        <button
          type="button"
          className={styles.btn}
          aria-expanded={showIosHint}
          onClick={() => setShowIosHint((v) => !v)}
        >
          <FaMobileAlt aria-hidden="true" />
          <span>iPhone'го орнотуу</span>
        </button>
        {showIosHint && (
          <p className={styles.hint}>
            Safari'де төмөнкү «Бөлүшүү» баскычын басып, «Башкы экранга кошуу» дегенди тандаңыз.
          </p>
        )}
      </div>
    );
  }

  return null;
}

/** Интернет жок болгондо беттин үстүндө чыгат */
export function OfflineBanner() {
  const online = useOnline();
  if (online) return null;
  return (
    <div className={styles.offline} role="status">
      <FaWifi aria-hidden="true" />
      <span>Интернет жок. Мурун ачылган маалымат көрсөтүлүп жатат.</span>
    </div>
  );
}
