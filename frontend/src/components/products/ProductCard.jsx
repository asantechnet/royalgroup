import { Link } from "react-router-dom";
import { ShoppingBag } from "lucide-react";
import Button from "../ui/Button";
import { localizedPath } from "../../lib/localizedPath";
import { phoneDigits, useFooterSettings } from "../../content/footerSettingsContext";
import { productText } from "../../content/productMessages";
import Skeleton from "../ui/Skeleton";
import { categoryMessages } from "../../dashboard/components/categoryMessages";
export function OrderButton({ product, locale }) {
 const { settings, status } = useFooterSettings(); const m = productText[locale] ?? productText.en;
 const number = phoneDigits(settings?.phone); if (status !== "ready" || !settings?.is_configured || !number) return null;
 const message = encodeURIComponent(m.message + " " + product.title);
 return <Button as="a" size="sm" startIcon={<ShoppingBag className="size-4" />} href={`https://wa.me/${number}?text=${message}`} target="_blank" rel="noopener noreferrer">{m.order}</Button>;
}
export function ProductSkeleton() { return <div className="overflow-hidden rounded-lg border border-border bg-white" aria-hidden="true"><div className="relative"><Skeleton className="aspect-[1.4] w-full" /><Skeleton className="absolute start-4 top-4 h-6 w-24 rounded-full" /></div><div className="p-5"><Skeleton className="h-5 w-3/4" /><div className="mt-5 flex justify-between"><Skeleton className="h-4 w-20" /><Skeleton className="h-9 w-28" /></div></div></div>; }
export default function ProductCard({ product, locale }) { const m = productText[locale] ?? productText.en; return <article className="group h-full overflow-hidden rounded-lg border border-border bg-white shadow-card transition-all hover:-translate-y-1.5 hover:border-brand-secondary/45"><Link to={localizedPath(locale, `products/${product.slug}`)} className="block"><div className="relative aspect-[1.4] overflow-hidden bg-brand-primary/10">{product.image && <img alt="" src={product.image} className="size-full object-cover transition duration-500 group-hover:scale-110" />}<span className="absolute start-4 top-4 rounded-full bg-white px-3 py-1 text-xs font-bold text-brand-primary">{product.category || categoryMessages[locale].unavailable}</span></div><h2 className="p-5 font-heading text-h4 font-bold text-ink">{product.title}</h2></Link><div className="flex items-center justify-between gap-3 px-5 pb-5"><Link className="text-sm font-bold text-brand-primary" to={localizedPath(locale, `products/${product.slug}`)}>{m.view}</Link><OrderButton product={product} locale={locale} /></div></article>; }
