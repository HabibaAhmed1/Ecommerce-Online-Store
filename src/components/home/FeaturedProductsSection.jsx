
import { Link } from "react-router-dom";
import { FaArrowRight } from "react-icons/fa";
import FeaturedProducts from "../featuredProducts/FeaturedProducts";

export default function FeaturedProductsSection() {
  return (
    <section className="w-full bg-[#f8f9fc] px-5 py-12 transition-colors duration-200 dark:bg-[#111827] md:py-16">
      <div className="mx-auto w-full max-w-[1320px]">

        {/* Section Header */}
        <div className="mb-10 flex items-center justify-between gap-4">
          <div>
            <h2 className="text-[26px] font-bold leading-tight text-slate-900 dark:!text-white">
              Featured Products
            </h2>

            <p className="mt-2 text-base text-slate-500 dark:!text-slate-400">
              Handpicked just for you
            </p>
          </div>

          <Link
            to="/shop"
            className="flex shrink-0 items-center gap-2 text-sm font-semibold text-[#6045df] transition hover:text-[#3921c7] dark:text-purple-300 dark:hover:text-purple-200"
          >
            View All
            <FaArrowRight />
          </Link>
        </div>

        {/* Products */}
        <FeaturedProducts />

      </div>
    </section>
  );
}
