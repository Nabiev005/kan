import { useState } from "react";
import { FaArrowLeft, FaArrowRight, FaSearch } from "react-icons/fa";
import styles from "./NewsPage.module.css";

interface NewsItem {
  id: number;
  title: string;
  description: string;
  date: string;
  image: string;
  category: string;
}

const newsData: NewsItem[] = [
  {
    id: 1,
    title: "Кан айылында майрамдык иш-чара өттү",
    description:
      "Айылда улуттук майрамга карата концерт жана майрамдык иш-чара өткөрүлдү.",
    date: "21.12.2026",
    image: "/images/news-1.jpg",
    category: "Жаңылыктар",
  },
  {
    id: 2,
    title: "Жол оңдоо иштери башталды",
    description: "Айыл ичиндеги негизги жолдорду оңдоо иштери башталды.",
    date: "19.12.2026",
    image: "/images/news-2.jpg",
    category: "Жаңылыктар",
  },
  {
    id: 3,
    title: "Алма түшүмү жакшы болду",
    description: "Быйыл айылдагы алма түшүмү өткөн жылга салыштырмалуу жакшы.",
    date: "17.12.2026",
    image: "/images/news-3.jpg",
    category: "Жаңылыктар",
  },
  {
    id: 4,
    title: "Сатылат: айыл чарба продукциясы",
    description:
      "Айыл тургундары үчүн жаңы айыл чарба продукциялары сатылууда.",
    date: "16.12.2026",
    image: "/images/news-4.jpg",
    category: "Объявления",
  },
  {
    id: 5,
    title: "Спорттук мелдеш өткөрүлөт",
    description: "Жаштар арасында футбол боюнча спорттук мелдеш уюштурулат.",
    date: "15.12.2026",
    image: "/images/news-5.jpg",
    category: "Мероприятия",
  },
  {
    id: 6,
    title: "Мектепте билим берүү семинары",
    description: "Мугалимдер үчүн билим берүү семинары өткөрүлдү.",
    date: "14.12.2026",
    image: "/images/news-6.jpg",
    category: "Мероприятия",
  },
  {
    id: 7,
    title: "Айылда жаңы спорт аянтчасы ачылды",
    description: "Айыл жаштары үчүн жаңы спорттук аянтча пайдаланууга берилди.",
    date: "12.12.2026",
    image: "/images/news-1.jpg",
    category: "Жаңылыктар",
  },
];

const categories = ["Бардыгы", "Жаңылыктар", "Объявления", "Мероприятия"];

export const NewsPage = () => {
  const [activeCategory, setActiveCategory] = useState("Бардыгы");
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const itemsPerPage = 6;

  // Фильтр жана издөө
  const filteredNews = newsData.filter((item) => {
    const matchesCategory =
      activeCategory === "Бардыгы" || item.category === activeCategory;

    const matchesSearch = item.title
      .toLowerCase()
      .includes(search.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  // Пагинация
  const totalPages = Math.ceil(filteredNews.length / itemsPerPage);

  const startIndex = (currentPage - 1) * itemsPerPage;

  const currentNews = filteredNews.slice(startIndex, startIndex + itemsPerPage);

  return (
    <div className={styles.newsPage}>
      {/* PAGE BANNER */}
      <section className={styles.banner}>
        <h1>Жаңылыктар</h1>

        <p>Башкы бет &gt; Жаңылыктар</p>
      </section>

      {/* MAIN CONTENT */}
      <div className={styles.content}>
        {/* SIDEBAR */}
        <aside className={styles.sidebar}>
          <h2>Бөлүмдөр</h2>

          {categories.map((category) => (
            <button
              key={category}
              type="button"
              className={
                activeCategory === category
                  ? styles.activeCategory
                  : styles.categoryButton
              }
              onClick={() => {
                setActiveCategory(category);
                setCurrentPage(1);
              }}
            >
              {category}
            </button>
          ))}
        </aside>

        {/* NEWS SECTION */}
        <main className={styles.newsContent}>
          {/* SEARCH */}
          <div className={styles.searchBox}>
            <input
              type="text"
              placeholder="Жаңылыктарды издөө..."
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setCurrentPage(1);
              }}
            />

            <button type="button" aria-label="Издөө">
              <FaSearch aria-hidden="true" />
            </button>
          </div>

          {/* NEWS CARDS */}
          <div className={styles.newsGrid}>
            {currentNews.map((item) => (
              <article className={styles.newsCard} key={item.id}>
                <div className={styles.imageWrapper}>
                  <img src={item.image} alt={item.title} />

                  <span className={styles.date}>{item.date}</span>
                </div>

                <div className={styles.cardBody}>
                  <span className={styles.category}>{item.category}</span>

                  <h3>{item.title}</h3>

                  <p>{item.description}</p>

                  <a href={`/news/${item.id}`}>
                    <span>Толук маалымат</span>
                    <FaArrowRight aria-hidden="true" />
                  </a>
                </div>
              </article>
            ))}
          </div>

          {/* EMPTY MESSAGE */}
          {currentNews.length === 0 && (
            <div className={styles.empty}>
              <h3>Маалымат табылган жок</h3>
              <p>Башка сөз менен издеп көрүңүз.</p>
            </div>
          )}

          {/* PAGINATION */}
          {totalPages > 1 && (
            <div className={styles.pagination}>
              <button
                type="button"
                aria-label="Мурунку бет"
                disabled={currentPage === 1}
                onClick={() => setCurrentPage(currentPage - 1)}
              >
                <FaArrowLeft aria-hidden="true" />
              </button>

              {Array.from({ length: totalPages }, (_, index) => index + 1).map(
                (page) => (
                  <button
                    type="button"
                    key={page}
                    className={currentPage === page ? styles.activePage : ""}
                    onClick={() => setCurrentPage(page)}
                  >
                    {page}
                  </button>
                ),
              )}

              <button
                type="button"
                aria-label="Кийинки бет"
                disabled={currentPage === totalPages}
                onClick={() => setCurrentPage(currentPage + 1)}
              >
                <FaArrowRight aria-hidden="true" />
              </button>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};