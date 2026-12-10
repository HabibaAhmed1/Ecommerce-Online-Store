
export default function OrdersLoading() {
  return (
    <div className="space-y-4">
      {[1, 2, 3, 4].map((item) => (
        <div
          key={item}
          className="h-[110px] animate-pulse rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#14192D]"
        >
          <div className="mb-3 flex gap-3">
            <div className="h-4 w-24 rounded bg-slate-200 dark:bg-slate-700" />
            <div className="h-5 w-20 rounded-full bg-slate-200 dark:bg-slate-700" />
          </div>

          <div className="h-3 w-28 rounded bg-slate-200 dark:bg-slate-700" />

          <div className="mt-2 h-3 w-16 rounded bg-slate-200 dark:bg-slate-700" />
        </div>
      ))}
    </div>
  );
}
