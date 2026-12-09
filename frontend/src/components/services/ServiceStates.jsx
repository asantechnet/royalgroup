import Skeleton from "../ui/Skeleton";

export function ServiceSkeletons({ label }) {
  return Array.from({ length: 6 }, (_, index) => <div key={index} className="flex min-h-60 flex-col rounded-2xl bg-white p-7 sm:p-8">
    {index === 0 && <span className="sr-only" role="status">{label}</span>}
    <div className="flex items-start justify-between"><Skeleton className="size-12 rounded-xl" /><Skeleton className="h-4 w-7" /></div>
    <div className="mt-8 space-y-3"><Skeleton className="h-6 w-2/3" /><Skeleton className="h-4 w-full" /><Skeleton className="h-4 w-4/5" /></div>
  </div>);
}

export function ServiceState({ error, retry, messages }) {
  return <div className="col-span-full rounded-xl border border-border bg-white p-8 text-center text-muted" role={error ? "alert" : "status"}>
    <p>{error ? messages.error : messages.empty}</p>
    {error && <button className="mt-3 font-bold text-brand-primary underline" type="button" onClick={retry}>{messages.retry}</button>}
  </div>;
}
