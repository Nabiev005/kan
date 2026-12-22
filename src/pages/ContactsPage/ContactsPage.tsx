import { FaPhoneAlt, FaWhatsapp } from "react-icons/fa";
import type { PortalPage } from "../../types/portal";
import { USEFUL_CONTACTS, VILLAGE_LABELS } from "../../data/mockPortalData";
import { PageHeader } from "../../components/PageHeader/PageHeader";
import { ContactIcon } from "../../components/ContactIcon/ContactIcon";
import styles from "./ContactsPage.module.css";

interface ContactsPageProps {
  onSelectPage: (page: PortalPage) => void;
}

export function ContactsPage({ onSelectPage }: ContactsPageProps) {
  return (
    <div>
      <PageHeader
        title="Байланыштар"
        intro="Айыл өкмөтү, мектеп, медицина жана суу маселелери боюнча кимге чалуу керек."
        image="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1600&q=80"
        onGoHome={onSelectPage}
      />

      <div className="wrap">
        <ul className={styles.list}>
          {USEFUL_CONTACTS.map((c) => (
            <li
              key={c.id}
              className={`${styles.item} ${c.kind === "emergency" ? styles.emergency : ""}`}
            >
              <span className={styles.icon}>
                <ContactIcon kind={c.kind} />
              </span>
              <div className={styles.info}>
                <h2 className={styles.label}>{c.label}</h2>
                <p className={styles.meta}>
                  {c.hours}
                  {c.village && c.village !== "all"
                    ? `. ${VILLAGE_LABELS[c.village]}`
                    : ". Үч айылга тең"}
                </p>
              </div>
              <div className={styles.actions}>
                <a className={styles.call} href={`tel:${c.phone.replace(/\s+/g, "")}`}>
                  <FaPhoneAlt aria-hidden="true" />
                  <span>{c.phone}</span>
                </a>
                {c.whatsapp && (
                  <a
                    className={styles.wa}
                    href={c.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${c.label}: WhatsApp аркылуу жазуу`}
                  >
                    <FaWhatsapp aria-hidden="true" />
                  </a>
                )}
              </div>
            </li>
          ))}
        </ul>

        <p className={styles.note}>
          Номер өзгөрсө же жаңы номер кошуу керек болсо, айыл өкмөтүнө кайрылыңыз.
        </p>
      </div>
    </div>
  );
}
