import { Link } from "react-router-dom";
import { ShoppingBag } from "lucide-react";
import Button from "../ui/Button";
import { localizedPath } from "../../lib/localizedPath";
import { phoneDigits, useFooterSettings } from "../../content/footerSettingsContext";
import { productText } from "../../content/productMessages";
import Skeleton from "../ui/Skeleton";
import { categoryMessages } from "../../dashboard/components/categoryMessages";
export function OrderButton({ product, locale, className }) {
 const { settings, status } = useFooterSettings(); const m = productText[locale] ?? productText.en;
 const number = phoneDigits(settings?.whatsapp_phone); if (status !== "ready" || !settings?.is_configured || !number) return null;
 const message = encodeURIComponent(m.message + " " + product.title);
 return <Button as="a" size="sm" className={className} startIcon={<ShoppingBag className="size-4" />} href={`https://wa.me/${number}?text=${message}`} target="_blank" rel="noopener noreferrer">{m.order}</Button>;
}
export function ProductSkeleton() { return <div className="overflow-hidden rounded-lg border border-border bg-white" aria-hidden="true"><div className="relative"><Skeleton className="aspect-[1.4] w-full" /><Skeleton className="absolute start-4 top-4 h-6 w-24 rounded-full" /></div><div className="p-5"><Skeleton className="h-5 w-3/4" /><Skeleton className="mt-5 h-9 w-full" /></div></div>; }
export default function ProductCard({ product, locale }) { return <article className="group relative flex h-full flex-col overflow-hidden rounded-lg border border-border bg-white shadow-card transition-all hover:-translate-y-1.5 hover:border-brand-secondary/45"><div className="relative aspect-[1.4] overflow-hidden bg-white p-3">{product.image && <img alt="" src={product.image} className="size-full object-contain transition duration-500 group-hover:scale-105" />}<span className="absolute start-4 top-4 rounded-full bg-brand-primary/12 px-3 py-1 text-[11px] font-bold text-brand-primary">{product.category || categoryMessages[locale].unavailable}</span></div><h2 className="p-5 font-heading text-lg font-bold text-ink"><Link to={localizedPath(locale, `products/${product.slug}`)} className="after:absolute after:inset-0 focus-visible:outline-2 focus-visible:outline-brand-secondary">{product.title}</Link></h2><div className="relative z-10 mt-auto px-5 pb-5 pointer-events-none"><OrderButton className="pointer-events-auto w-full" product={product} locale={locale} /></div></article>; }
