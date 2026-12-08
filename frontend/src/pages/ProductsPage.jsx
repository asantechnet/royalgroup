import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { SlidersHorizontal } from "lucide-react";
import { listProducts } from "../content/productApi";
import { productText } from "../content/productMessages";
import ProductCard, { ProductSkeleton } from "../components/products/ProductCard";
import SearchField from "../components/ui/SearchField";
import FilterPopover from "../components/ui/FilterPopover";
import Button from "../components/ui/Button";
import Checkbox from "../components/ui/Checkbox";
import Pagination from "../components/ui/Pagination";
export default function ProductsPage({ locale }) {
 const m=productText[locale] ?? productText.en; const dir=locale === "en" ? "ltr" : "rtl";
 const [params,setParams]=useSearchParams(); const search=params.get("search") || "";
 const [filter,setFilter]=useState([]); const [pending,setPending]=useState([]); const [open,setOpen]=useState(false); const [page,setPage]=useState(1); const [result,setResult]=useState(null); const [loading,setLoading]=useState(true); const [error,setError]=useState(false); const [retry,setRetry]=useState(0);
 useEffect(()=>{let active=true; const timer=setTimeout(()=>{setLoading(true);setError(false);listProducts({locale,search:search || undefined,categories:filter.length ? filter : undefined,page}).then(data=>{if(active)setResult(data)}).catch(()=>{if(active)setError(true)}).finally(()=>{if(active)setLoading(false)});},250); return ()=>{active=false;clearTimeout(timer)}},[locale,search,filter,page,retry]);
 function updateSearch(value){setParams(value ? {search:value} : {}, {replace:true});setPage(1)}
 return <main className="bg-white px-5 py-16 sm:px-8 sm:py-20 lg:py-24"><div className="mx-auto max-w-7xl"><div className="flex items-center justify-between gap-4 border-y border-border py-4"><SearchField className="min-w-0 flex-1 sm:max-w-xs" label={m.search} placeholder={m.search} clearLabel={m.clear} maxLength={100} value={search} dir={dir} onChange={e=>updateSearch(e.target.value)} onClear={()=>updateSearch("")} /><FilterPopover hideTitle dir={dir} title={m.filter} open={open} onOpenChange={value=>{if(value)setPending(filter);setOpen(value)}} activeFilterCount={filter.length} activeFiltersLabel={m.filter} clearLabel={m.clear} applyLabel={m.apply} onClear={()=>{setFilter([]);setPending([]);setPage(1);setOpen(false)}} onApply={()=>{setFilter(pending);setPage(1)}} trigger={<Button variant="outline" aria-label={m.filter} startIcon={<SlidersHorizontal className="size-4" />}><span className="hidden md:inline">{m.filter}</span></Button>}><fieldset><legend className="font-bold">{m.category}</legend>{(result?.filters?.categories || []).map(c=><label key={c.id} className="mt-2 flex items-center gap-2"><Checkbox checked={pending.includes(c.id)} onChange={()=>setPending(pending.includes(c.id)?pending.filter(id=>id!==c.id):[...pending,c.id])} />{c.name}</label>)}</fieldset></FilterPopover></div>{error && <p role="alert" className="mt-6">{m.error} <Button onClick={()=>setRetry(n=>n+1)}>{m.retry}</Button></p>}{!loading && !error && !result?.data?.length && <p role="status" className="mt-8 text-center">{m.empty}</p>}<div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{loading ? <><span className="sr-only" role="status">{m.loading}</span>{[1,2,3,4].map(n=><ProductSkeleton key={n}/>)}</> : !error && result?.data.map(product=><ProductCard key={product.id} product={product} locale={locale}/>)}</div>{!loading && result?.last_page>1 && <Pagination dir={dir} pageIndex={page-1} pageCount={result.last_page} onPageChange={n=>setPage(n+1)} previousLabel={m.previous} nextLabel={m.next} paginationLabel={m.page} />}</div></main>;
}
