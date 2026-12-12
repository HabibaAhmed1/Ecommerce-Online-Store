
import { Link } from "react-router-dom";
import { FiSmartphone, FiArrowUpRight } from "react-icons/fi";

const categories = [
  {
    title: "Electronics",
    subtitle: "Explore electronics",
    count: "18 products",
    icon: <FiSmartphone />,
    category: "Electronics",
  },
  {
    title: "أجهزة إلكترونية",
    subtitle: "اكتشف الأجهزة الإلكترونية",
    count: "1 product",
    icon: <FiSmartphone />,
    category: "أجهزة إلكترونية",
  },
];

export default function CategoriesSection() {
  return (
    <section className="bg-white px-5 py-16 transition-colors duration-200 dark:bg-[#0f1424]">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 text-center">
          <h2 className="mb-2 text-2xl font-bold text-slate-900 dark:!text-white md:text-3xl">
            Shop by Category
          </h2>

          <p className="text-sm text-slate-500 dark:!text-slate-400">
            Browse our wide range of categories
          </p>
        </div>

        <div className="mx-auto grid max-w-3xl grid-cols-1 gap-5 sm:grid-cols-2">
          {categories.map((category) => (
            <Link
              to={`/shop?category=${encodeURIComponent(category.category)}`}
              key={category.title}
              className="group flex min-h-44 flex-col items-center justify-center rounded-xl border border-slate-200 bg-white p-6 text-center shadow-sm transition hover:-translate-y-1 hover:border-[#6b4ce6] hover:shadow-md dark:border-slate-800 dark:bg-[#14192D]"
            >
              <span className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-purple-50 text-2xl text-[#6045df] dark:bg-[#29204F] dark:text-purple-300">
                {category.icon}
              </span>

              <h3 className="mb-1 font-semibold text-slate-800 dark:!text-white">
                {category.title}
              </h3>

              <p className="mb-2 text-xs text-slate-500 dark:!text-slate-400">
                {category.subtitle}
              </p>

              <span className="flex items-center gap-1 text-xs font-medium text-[#6045df] dark:text-purple-300">
                {category.count}
                <FiArrowUpRight />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
