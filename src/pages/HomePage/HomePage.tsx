import type { IconType } from "react-icons";
import {
  FaArrowRight,
  FaBuilding,
  FaCalendarAlt,
  FaGraduationCap,
  FaHospital,
  FaMountain,
  FaNewspaper,
  FaSchool,
  FaShoppingCart,
} from "react-icons/fa";
import styles from "./HomePage.module.css";

interface NewsPreview {
  id: number;
  title: string;
  date: string;
  image: string;
}

interface ContactPreview {
  id: number;
  Icon: IconType;
  title: string;
  phone: string;
}

interface CategoryPreview {
  Icon: IconType;
  title: string;
}

const news: NewsPreview[] = [
  {
    id: 1,
    title: "Кан айылында жаңы спорттук аянтча ачылды",
    date: "21.12.2026",
    image: "/images/news-1.jpg",
  },
  {
    id: 2,
    title: "Айылда жол оңдоо иштери башталды",
    date: "19.12.2026",
    image: "/images/news-2.jpg",
  },
  {
    id: 3,
    title: "Мектепте жаңы иш-чара өткөрүлдү",
    date: "18.12.2026",
    image: "/images/news-3.jpg",
  },
];

const contacts: ContactPreview[] = [
  {
    id: 1,
    Icon: FaBuilding,
    title: "Айыл өкмөтү",
    phone: "+996 700 123 456",
  },
  {
    id: 2,
    Icon: FaSchool,
    title: "Мектеп",
    phone: "+996 312 123 789",
  },
  {
    id: 3,
    Icon: FaHospital,
    title: "Оорукана",
    phone: "+996 555 987 654",
  },
];

const categories: CategoryPreview[] = [
  { Icon: FaNewspaper, title: "Жаңылыктар" },
  { Icon: FaShoppingCart, title: "Айыл базар" },
  { Icon: FaGraduationCap, title: "Билим берүү" },
  { Icon: FaHospital, title: "Саламаттык" },
  { Icon: FaMountain, title: "Туризм" },
];

export const HomePage = () => {
  return (
    <div className={styles.homePage}>
      {/* HERO BANNER */}
      <section className={styles.heroBanner}>
        <div className={styles.heroContent}>
          <h1>Кан айылы — биздин жалпы үйүбүз!</h1>

          <p>Жашоо, өнүгүү, келечек — биздин айылда.</p>

          <button type="button">
            <span>Айыл тууралуу билүү</span>
            <FaArrowRight aria-hidden="true" />
          </button>
        </div>
      </section>

      {/* CATEGORY BAR */}
      <section className={styles.categoryBar}>
        {categories.map(({ Icon, title }) => (
          <div className={styles.categoryItem} key={title}>
            <Icon aria-hidden="true" />
            <h3>{title}</h3>
          </div>
        ))}
      </section>

      {/* MAIN CONTENT */}
      <main className={styles.mainContent}>
        {/* LATEST NEWS */}
        <section className={styles.latestNews}>
          <div className={styles.sectionHeader}>
            <h2>Акыркы жаңылыктар</h2>
            <a href="/news">
              <span>Баарын көрүү</span>
              <FaArrowRight aria-hidden="true" />
            </a>
          </div>

          <div className={styles.newsList}>
            {news.map((item) => (
              <article className={styles.newsCard} key={item.id}>
                <img src={item.image} alt={item.title} />

                <div>
                  <h3>{item.title}</h3>
                  <span>
                    <FaCalendarAlt aria-hidden="true" />
                    <span>{item.date}</span>
                  </span>
                  <p>
                    Айылдагы акыркы жаңылыктар жана маанилүү окуялар тууралуу
                    маалымат.
                  </p>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* USEFUL CONTACTS */}
        <aside className={styles.usefulContacts}>
          <h2>Пайдалуу байланыштар</h2>

          {contacts.map(({ id, Icon, title, phone }) => (
            <div className={styles.contactItem} key={id}>
              <Icon aria-hidden="true" />

              <div>
                <h3>{title}</h3>
                <p>{phone}</p>
              </div>
            </div>
          ))}

          <button type="button">
            <span>Бардык байланыштар</span>
            <FaArrowRight aria-hidden="true" />
          </button>
        </aside>
      </main>
    </div>
  );
};
