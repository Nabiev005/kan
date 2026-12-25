import { useMemo, useState } from "react";
import { FaArrowLeft, FaArrowRight, FaSearch } from "react-icons/fa";
import type { NewsCategory } from "../../types/portal";
import { IMAGES } from "../../data/mockPortalData";
import { usePortal } from "../../store/portalContext";
import { PageHeader } from "../../components/PageHeader/PageHeader";
import { VillageFilter } from "../../components/VillageFilter/VillageFilter";
import { NewsCard } from "../../components/NewsCard/NewsCard";
import { NewsDetail } from "../../components/NewsDetail/NewsDetail";
import { Reveal } from "../../components/Reveal/Reveal";
import { useOpenParam } from "../../utils/useOpenParam";
import { usePageTitle } from "../../utils/usePageTitle";
import styles from "./NewsPage.module.css";

const CATEGORIES: (NewsCategory | "all")[] = [
  "all",
  "Жаңылыктар",
  "Жарыялар",
  "Иш-чаралар",
];

const ITEMS_PER_PAGE = 6;

export function NewsPage() {
  const { news, selectedVillage, setSelectedVillage: onSelectVillage } = usePortal();
  const [activeCategory, setActiveCategory] = useState<NewsCategory | "all">("all");
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [openId, setOpenId] = useOpenParam();
  const openNews = news.find((n) => n.id === openId) ?? null;
  usePageTitle(openNews ? openNews.title : "Жаңылыктар");

  const filteredNews = useMemo(() => {
    const query = search.trim().toLowerCase();
    return news.filter((item) => {
      const matchesCategory =
        activeCategory === "all" || item.category === activeCategory;
      const matchesVillage =
        selectedVillage === "all" || item.village === selectedVillage;
      const matchesSearch =
        query.length === 0 ||
        item.title.toLowerCase().includes(query) ||
        item.excerpt.toLowerCase().includes(query);
      return matchesCategory && matchesVillage && matchesSearch;
    });
  }, [news, activeCategory, selectedVillage, search]);

  const totalPages = Math.max(1, Math.ceil(filteredNews.length / ITEMS_PER_PAGE));
  const page = Math.min(currentPage, totalPages);
  const startIndex = (page - 1) * ITEMS_PER_PAGE;
  const currentNews = filteredNews.slice(startIndex, startIndex + ITEMS_PER_PAGE);

  const changePage = (next: number) => {
    setCurrentPage(next);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const resetFilters = () => {
    setActiveCategory("all");
    setSearch("");
    onSelectVillage("all");
    setCurrentPage(1);
  };

  return (
    <div>
      <PageHeader
        title="Жаңылыктар"
        intro="Айыл өкмөтүнүн жарыялары, жамааттын иш-чаралары жана үч айылдын күнүмдүк кабарлары."
        image={IMAGES.street}
      />

      <div className="wrap">
        <div className={styles.toolbar}>
          <div className={styles.tabs} role="tablist" aria-label="Бөлүмдөр">
            {CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={activeCategory === category}
                className={`${styles.tab} ${activeCategory === category ? styles.tabActive : ""}`}
                onClick={() => {
                  setActiveCategory(category);
                  setCurrentPage(1);
                }}
              >
                {category === "all" ? "Баары" : category}
              </button>
            ))}
          </div>

          <label className={styles.searchBox}>
            <FaSearch aria-hidden="true" />
            <span className="visually-hidden">Жаңылыктардан издөө</span>
            <input
              type="search"
              placeholder="Жаңылыктардан издөө"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setCurrentPage(1);
              }}
            />
          </label>
        </div>

        <div className={styles.villageRow}>
          <VillageFilter
            value={selectedVillage}
            onChange={(v) => {
              onSelectVillage(v);
              setCurrentPage(1);
            }}
          />
          <span className={styles.count} aria-live="polite">
            {filteredNews.length} кабар табылды
          </span>
        </div>

        {currentNews.length > 0 ? (
          <Reveal
            stagger
            key={`${activeCategory}-${selectedVillage}-${page}`}
            className={styles.grid}
          >
            {currentNews.map((item) => (
              <NewsCard key={item.id} item={item} onOpen={(n) => setOpenId(n.id)} />
            ))}
          </Reveal>
        ) : (
          <div className={styles.empty}>
            <h2>Бул тандоо боюнча кабар жок</h2>
            <p>Башка сөз менен издеңиз же чыпкаларды тазалаңыз.</p>
            <button type="button" className={styles.resetBtn} onClick={resetFilters}>
              Чыпкаларды тазалоо
            </button>
          </div>
        )}

        {totalPages > 1 && (
          <nav className={styles.pagination} aria-label="Беттер">
            <button
              type="button"
              aria-label="Мурунку бет"
              disabled={page === 1}
              onClick={() => changePage(page - 1)}
            >
              <FaArrowLeft aria-hidden="true" />
            </button>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
              <button
                type="button"
                key={n}
                aria-current={page === n ? "page" : undefined}
                className={page === n ? styles.activePage : ""}
                onClick={() => changePage(n)}
              >
                {n}
              </button>
            ))}
            <button
              type="button"
              aria-label="Кийинки бет"
              disabled={page === totalPages}
              onClick={() => changePage(page + 1)}
            >
              <FaArrowRight aria-hidden="true" />
            </button>
          </nav>
        )}
      </div>

      {openNews && <NewsDetail item={openNews} onClose={() => setOpenId(null)} />}
    </div>
  );
}
