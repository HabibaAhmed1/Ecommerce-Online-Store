const CartLoading = () => {
  return (
    <main className="min-h-[70vh] bg-[#f7f9fc] px-4 py-8 dark:bg-[#0f172a]">
      <div className="mx-auto max-w-[1248px] animate-pulse">
        <div className="mb-8 h-8 w-48 rounded bg-slate-200 dark:bg-slate-700" />

        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[2fr_0.97fr]">
          <div className="space-y-6">
            <div className="space-y-4 rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-700 dark:bg-slate-900">
              {[1, 2].map((item) => (
                <div key={item} className="flex gap-4">
                  <div className="h-20 w-20 rounded-lg bg-slate-200 dark:bg-slate-700" />

                  <div className="flex-1 space-y-3">
                    <div className="h-4 w-1/3 rounded bg-slate-200 dark:bg-slate-700" />
                    <div className="h-4 w-1/4 rounded bg-slate-200 dark:bg-slate-700" />
                    <div className="h-7 w-28 rounded bg-slate-200 dark:bg-slate-700" />
                  </div>
                </div>
              ))}
            </div>

            <div className="h-28 rounded-xl bg-slate-200 dark:bg-slate-700" />
          </div>

          <div className="h-[455px] rounded-xl bg-white dark:bg-slate-900" />
        </div>
      </div>
    </main>
  );
};

export default CartLoading;