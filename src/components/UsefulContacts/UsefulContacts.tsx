import { FaPhoneAlt } from "react-icons/fa";
import type { ContactItem } from "../../types/portal";
import { ContactIcon } from "../ContactIcon/ContactIcon";
import styles from "./UsefulContacts.module.css";

interface UsefulContactsProps {
  contacts: ContactItem[];
  onAllContactsClick?: () => void;
}

export function UsefulContacts({ contacts, onAllContactsClick }: UsefulContactsProps) {
  return (
    <aside className={styles.panel} aria-labelledby="useful-contacts-title">
      <h2 id="useful-contacts-title" className={styles.heading}>
        Керектүү телефондор
      </h2>

      <ul className={styles.list}>
        {contacts.map((item) => (
          <li key={item.id} className={styles.row}>
            <span className={styles.badge}>
              <ContactIcon kind={item.kind} />
            </span>
            <div className={styles.info}>
              <span className={styles.label}>{item.label}</span>
              {item.hours && <span className={styles.hours}>{item.hours}</span>}
            </div>
            <a
              href={`tel:${item.phone.replace(/\s+/g, "")}`}
              className={styles.phone}
              aria-label={`${item.label}: ${item.phone} номерине чалуу`}
            >
              <FaPhoneAlt aria-hidden="true" />
              <span>{item.phone}</span>
            </a>
          </li>
        ))}
      </ul>

      {onAllContactsClick && (
        <button type="button" className={styles.allBtn} onClick={onAllContactsClick}>
          Бардык байланыштар
        </button>
      )}
    </aside>
  );
}
