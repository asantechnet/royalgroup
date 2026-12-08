import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getProduct, listProducts } from "../content/productApi";
import { productText } from "../content/productMessages";
import { localizedPath } from "../lib/localizedPath";
import BlogBody from "../components/blog/BlogBody";
import { OrderButton } from "../components/products/ProductCard";
import { categoryMessages } from "../dashboard/components/categoryMessages";
import Button from "../components/ui/Button";
import Skeleton from "../components/ui/Skeleton";

function ProductDetailSkeleton({ label }) {
  return <main className="bg-white px-5 pb-24 pt-12 sm:px-8" role="status" aria-busy="true">
    <span className="sr-only">{label}</span>
    <div className="mx-auto grid max-w-7xl items-start gap-8 lg:grid-cols-12 lg:gap-12" aria-hidden="true">
      <div className="order-1 lg:col-span-4"><Skeleton className="aspect-[1.4] w-full rounded-lg" /><Skeleton className="mt-3 h-7 w-28 rounded-full" /><div className="mt-8 hidden rounded-lg border border-border p-5 lg:block"><Skeleton className="h-5 w-32" />{[0,1,2].map((n) => <div className="mt-3 flex gap-3" key={n}><Skeleton className="size-12 shrink-0" /><Skeleton className="h-4 w-3/4" /></div>)}</div></div>
      <div className="order-2 space-y-5 lg:col-span-8"><Skeleton className="h-10 w-3/4" /><Skeleton className="h-4 w-full" /><Skeleton className="h-4 w-full" /><Skeleton className="h-4 w-5/6" /><Skeleton className="h-4 w-full" /><Skeleton className="h-4 w-2/3" /><Skeleton className="h-10 w-28" /></div>
      <div className="order-3 rounded-lg border border-border p-5 lg:hidden"><Skeleton className="h-5 w-32" />{[0,1,2].map((n) => <div className="mt-3 flex gap-3" key={n}><Skeleton className="size-12 shrink-0" /><Skeleton className="h-4 w-3/4" /></div>)}</div>
    </div>
  </main>;
}

export default function ProductDetailPage({ locale, slug }) {
  const m = productText[locale] ?? productText.en;
  const [product, setProduct] = useState(null);
  const [related, setRelated] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [retry, setRetry] = useState(0);
  useEffect(() => {
    let active = true;
    queueMicrotask(() => { if (active) { setLoading(true); setError(false); } });
    getProduct(slug, locale).then(async (item) => {
      if (!active) return;
      setProduct(item);
      try {
        const data = await listProducts({ locale, categories: item.category_id ? [item.category_id] : undefined, exclude: item.id, per_page: 3 });
        let items = data.data;
        if (items.length < 3 && item.category_id) {
          const more = await listProducts({ locale, exclude: item.id, per_page: 6 });
          items = [...items, ...more.data.filter((candidate) => !items.some((existing) => existing.id === candidate.id))].slice(0, 3);
        }
        if (active) setRelated(items);
      } catch { if (active) setRelated([]); }
    }).catch(() => { if (active) setError(true); }).finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [locale, slug, retry]);
  if (loading) return <ProductDetailSkeleton label={m.loading} />;
  if (error) return <main role="alert" className="mx-auto max-w-7xl p-8">{m.error} <Button onClick={() => setRetry((n) => n + 1)}>{m.retry}</Button></main>;
  return <main className="bg-white px-5 pb-24 pt-12 sm:px-8"><div className="mx-auto grid max-w-7xl items-start gap-8 lg:grid-cols-12 lg:gap-12">
    <aside className="contents lg:sticky lg:top-28 lg:col-span-4 lg:block lg:self-start">
      <div className="order-1 lg:bg-white lg:pb-2">{product.image && <img alt={product.title} className="aspect-[1.4] w-full rounded-lg border border-border object-contain" src={product.image} />}<span className="mt-3 inline-flex rounded-full bg-brand-primary/12 px-4 py-2 text-sm font-bold text-brand-primary">{product.category || categoryMessages[locale].unavailable}</span></div>
      <section className="order-3 mt-2 overflow-hidden rounded-lg border border-border bg-white shadow-card lg:mt-8"><h3 className="border-b border-border px-5 py-4 font-heading font-bold">{m.related}</h3><div className="divide-y divide-border">{related.map((item) => <Link className="group flex gap-3 px-5 py-3 transition hover:bg-surface-muted" key={item.id} to={localizedPath(locale, `products/${item.slug}`)}>{item.image && <img src={item.image} alt="" className="size-12 shrink-0 rounded-md object-cover" />}<span className="min-w-0"><span className="block text-sm font-bold text-ink group-hover:text-brand-primary">{item.title}</span><span className="mt-1 block text-sm text-ink-muted">{item.category || categoryMessages[locale].unavailable}</span></span></Link>)}</div></section>
    </aside>
    <article className="order-2 min-w-0 lg:col-span-8"><h2 className="font-heading text-h2 font-extrabold text-brand-primary">{product.title}</h2><div className="mt-6 text-base leading-8 text-ink"><BlogBody document={product.body} /></div><OrderButton product={product} locale={locale} /></article>
  </div></main>;
}
