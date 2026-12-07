import { useEffect, useId, useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { A11y, Autoplay, Navigation, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import ProductCard, { ProductSkeleton } from "../products/ProductCard";
import { listProducts } from "../../content/productApi";
import { productText } from "../../content/productMessages";
import { localeMetadata } from "../../config/site";
import IconButton from "../ui/IconButton";

const popularTitles = { en: "Popular products", fa: "محصولات محبوب", ps: "مشهور محصولات" };

export default function ProductsCarousel({ locale, popular = false }) {
  const m = productText[locale] ?? productText.en;
  const titleId = useId();
  const content = { title: popular ? (popularTitles[locale] ?? popularTitles.en) : m.title, previous: m.previous, next: m.next, carouselLabel: popular ? (popularTitles[locale] ?? popularTitles.en) : m.products };
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [retry, setRetry] = useState(0);
  useEffect(() => {
    let active = true;
    queueMicrotask(() => { if (active) { setLoading(true); setError(false); } });
    async function loadProducts() {
      const first = await listProducts({ locale, per_page: 10 });
      if (!popular) return first.data;
      const page = Math.floor(Math.random() * (first.last_page || 1)) + 1;
      const result = page === 1 ? first : await listProducts({ locale, per_page: 10, page });
      const shuffled = [...result.data];
      for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
      }
      return shuffled;
    }
    loadProducts().then((items) => { if (active) setProducts(items); }).catch(() => { if (active) { setProducts([]); setError(true); } }).finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [locale, popular, retry]);
  const direction = localeMetadata[locale]?.direction ?? "ltr";
  const previousButtonRef = useRef(null);
  const nextButtonRef = useRef(null);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateMotionPreference = () => setPrefersReducedMotion(mediaQuery.matches);

    updateMotionPreference();
    mediaQuery.addEventListener("change", updateMotionPreference);

    return () => mediaQuery.removeEventListener("change", updateMotionPreference);
  }, []);

  return (
    <section aria-labelledby={titleId} className="home-activities overflow-hidden bg-white px-5 py-12 sm:px-8 sm:py-16 lg:px-12 lg:py-20" dir={direction}>
      <div className="mx-auto max-w-[1440px] rounded-[1.5rem] bg-brand-primary/5 px-6 py-10 sm:px-10 sm:py-12 lg:px-14">
        <div className="flex items-center justify-between gap-4">
            <h2 id={titleId} className="font-heading text-h3 font-extrabold leading-[1.2] tracking-tight text-brand-primary">{content.title}</h2>
            <div className="flex shrink-0 gap-2">
              <IconButton aria-label={content.previous} className="home-activities__previous grid size-10 place-items-center rounded-full border border-border bg-white text-brand-primary transition hover:border-brand-secondary hover:bg-brand-primary hover:text-white disabled:cursor-not-allowed disabled:opacity-40 sm:size-11" ref={previousButtonRef} size="none" variant="unstyled"><ArrowLeft aria-hidden="true" className="size-5 rtl:rotate-180" /></IconButton>
              <IconButton aria-label={content.next} className="home-activities__next grid size-10 place-items-center rounded-full border border-border bg-white text-brand-primary transition hover:border-brand-secondary hover:bg-brand-primary hover:text-white disabled:cursor-not-allowed disabled:opacity-40 sm:size-11" ref={nextButtonRef} size="none" variant="unstyled"><ArrowRight aria-hidden="true" className="size-5 rtl:rotate-180" /></IconButton>
            </div>
        </div>

        {error && <p role="alert" className="mt-6">{m.error} <button type="button" className="underline" onClick={() => setRetry((value) => value + 1)}>{m.retry}</button></p>}
        {!loading && !error && !products.length && <p role="status" className="mt-6 text-muted">{m.empty}</p>}
        <div className="mt-6 lg:mt-8">
          <Swiper
          dir={direction}
          key={locale}
          a11y={{
            containerMessage: content.carouselLabel,
            nextSlideMessage: content.next,
            prevSlideMessage: content.previous,
          }}
          breakpoints={{
            640: { slidesPerView: 2, spaceBetween: 14 },
            1024: { slidesPerView: 4, spaceBetween: 16 },
          }}
          autoplay={prefersReducedMotion ? false : { delay: 3000, disableOnInteraction: false, pauseOnMouseEnter: true }}
          modules={[A11y, Autoplay, Navigation, Pagination]}
          navigation
          onBeforeInit={(swiper) => {
            swiper.params.navigation.prevEl = previousButtonRef.current;
            swiper.params.navigation.nextEl = nextButtonRef.current;
          }}
          pagination={{ clickable: true, dynamicBullets: true }}
          rewind
          slidesPerView={1.25}
          spaceBetween={6}
          watchOverflow
        >
          {loading ? [0, 1, 2, 3].map((n) => <SwiperSlide key={n}><ProductSkeleton /></SwiperSlide>) : products.map((product) => (
            <SwiperSlide className="!h-auto pb-11" key={product.id}>
              <ProductCard product={product} locale={locale} />
            </SwiperSlide>
          ))}
        </Swiper>
        </div>
      </div>
    </section>
  );
}
