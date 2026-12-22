import { FaArrowRight, FaPhoneAlt } from "react-icons/fa";
import type { ContactItem } from "../../types/portal";
import styles from "./UsefulContacts.module.css";

interface UsefulContactsProps {
  contacts: ContactItem[];
  monumentImage?: string;
  onAllContactsClick?: () => void;
}

export function UsefulContacts({
  contacts,
  monumentImage = "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=800&q=80",
  onAllContactsClick,
}: UsefulContactsProps) {
  return (
    <aside className={styles.panel} aria-label="Пайдалуу байланыштар">
      <h2 className={styles.heading}>Пайдалуу байланыштар</h2>

      <ul className={styles.list}>
        {contacts.map((item) => (
          <li key={item.id} className={styles.row}>
            <span className={styles.badge} aria-hidden="true">
              <FaPhoneAlt />
            </span>
            <div className={styles.info}>
              <span className={styles.label}>{item.label}</span>
              <a
                href={`tel:${item.phone.replace(/\s+/g, "")}`}
                className={styles.phone}
              >
                {item.phone}
              </a>
            </div>
          </li>
        ))}
      </ul>

      <div className={styles.monumentCard}>
        <img
          src={monumentImage}
          alt="Аймактын көрүнүшү жана эстелик белгиси"
          className={styles.monumentImg}
        />
      </div>

      <button
        type="button"
        className={styles.allBtn}
        onClick={onAllContactsClick}
      >
        <span>Бардык контакттар</span>
        <FaArrowRight aria-hidden="true" />
      </button>
    </aside>
  );
}