import { useState } from "react";
import { FaArrowRight, FaChevronLeft, FaChevronRight } from "react-icons/fa";
import styles from "./HeroBanner.module.css";

interface SlideItem {
  title: string;
  subtitle: string;
  image: string;
  ctaLabel?: string;
}

interface HeroBannerProps {
  slides?: SlideItem[];
  pageTitle?: string;
  pageSubtitle?: string;
  breadcrumb?: string;
  backgroundImage?: string;
  onCtaClick?: () => void;
}

const DEFAULT_SLIDES: SlideItem[] = [
  {
    title: "Кан айылы — биздин жалпы үйүбүз!",
    subtitle: "Жашоо, өнүгүү, келечек — биздин айылда",
    image:
      "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1500&q=80",
    ctaLabel: "Айыл тууралуу",
  },
  {
    title: "Кан, Сары-Талаа жана Тунук-Суу жамааты",
    subtitle: "Алтын-Бешик аймагынын санариптик маалымат жана базар мейкиндиги",
    image:
      "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1500&q=80",
    ctaLabel: "Айыл Базарга өтүү",
  },
];

export function HeroBanner({
  slides = DEFAULT_SLIDES,
  pageTitle,
  pageSubtitle,
  breadcrumb,
  backgroundImage,
  onCtaClick,
}: HeroBannerProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const isSubpage = Boolean(pageTitle);

  const currentSlide = slides[activeIndex] ?? slides[0];
  const bgUrl = isSubpage
    ? backgroundImage ??
      "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1500&q=80"
    : currentSlide.image;

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  };

  return (
    <section
      className={`${styles.hero} ${isSubpage ? styles.subpageHero : ""}`}
      style={{ backgroundImage: `url(${bgUrl})` }}
    >
      <div className={styles.overlay} />

      {!isSubpage && slides.length > 1 && (
        <>
          <button
            type="button"
            className={`${styles.arrowBtn} ${styles.prevBtn}`}
            aria-label="Мурунку слайд"
            onClick={handlePrev}
          >
            <FaChevronLeft aria-hidden="true" />
          </button>
          <button
            type="button"
            className={`${styles.arrowBtn} ${styles.nextBtn}`}
            aria-label="Кийинки слайд"
            onClick={handleNext}
          >
            <FaChevronRight aria-hidden="true" />
          </button>
        </>
      )}

      <div className={styles.content}>
        <h1 className={styles.title}>
          {isSubpage ? pageTitle : currentSlide.title}
        </h1>

        {breadcrumb ? (
          <p className={styles.breadcrumb}>{breadcrumb}</p>
        ) : (
          <p className={styles.subtitle}>
            {isSubpage ? pageSubtitle : currentSlide.subtitle}
          </p>
        )}

        {!isSubpage && currentSlide.ctaLabel && (
          <button type="button" className={styles.ctaBtn} onClick={onCtaClick}>
            <span>{currentSlide.ctaLabel}</span>
            <FaArrowRight aria-hidden="true" />
          </button>
        )}
      </div>

      {!isSubpage && slides.length > 1 && (
        <div className={styles.dots} aria-label="Слайд көрсөткүчтөрү">
          {slides.map((slide, idx) => (
            <button
              key={slide.title}
              type="button"
              aria-label={`Слайд ${idx + 1}`}
              className={`${styles.dot} ${idx === activeIndex ? styles.dotActive : ""}`}
              onClick={() => setActiveIndex(idx)}
            />
          ))}
        </div>
      )}
    </section>
  );
}