import styles from "./HomePage.module.css";

const news = [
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

const contacts = [
  {
    id: 1,
    icon: "🏛️",
    title: "Айыл өкмөтү",
    phone: "+996 700 123 456",
  },
  {
    id: 2,
    icon: "🏫",
    title: "Мектеп",
    phone: "+996 312 123 789",
  },
  {
    id: 3,
    icon: "🏥",
    title: "Оорукана",
    phone: "+996 555 987 654",
  },
];

const categories = [
  { icon: "📰", title: "Жаңылыктар" },
  { icon: "🛒", title: "Айыл базар" },
  { icon: "🎓", title: "Билим берүү" },
  { icon: "🏥", title: "Саламаттык" },
  { icon: "🏔️", title: "Туризм" },
];

export const HomePage = () => {
  return (
    <div className={styles.homePage}>
      {/* HERO BANNER */}
      <section className={styles.heroBanner}>
        <div className={styles.heroContent}>
          <h1>Кан айылы — биздин жалпы үйүбүз!</h1>

          <p>Жашоо, өнүгүү, келечек — биздин айылда.</p>

          <button>Айыл тууралуу билүү →</button>
        </div>
      </section>

      {/* CATEGORY BAR */}
      <section className={styles.categoryBar}>
        {categories.map((category) => (
          <div className={styles.categoryItem} key={category.title}>
            <span>{category.icon}</span>
            <h3>{category.title}</h3>
          </div>
        ))}
      </section>

      {/* MAIN CONTENT */}
      <main className={styles.mainContent}>
        {/* LATEST NEWS */}
        <section className={styles.latestNews}>
          <div className={styles.sectionHeader}>
            <h2>Акыркы жаңылыктар</h2>
            <a href="/news">Баарын көрүү →</a>
          </div>

          <div className={styles.newsList}>
            {news.map((item) => (
              <article className={styles.newsCard} key={item.id}>
                <img src={item.image} alt={item.title} />

                <div>
                  <h3>{item.title}</h3>
                  <span>📅 {item.date}</span>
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

          {contacts.map((contact) => (
            <div className={styles.contactItem} key={contact.id}>
              <span>{contact.icon}</span>

              <div>
                <h3>{contact.title}</h3>
                <p>{contact.phone}</p>
              </div>
            </div>
          ))}

          <button>Бардык байланыштар →</button>
        </aside>
      </main>
    </div>
  );
};
