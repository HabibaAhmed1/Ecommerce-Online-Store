
import { Link } from "react-router-dom";
import { FaArrowRight } from "react-icons/fa";
import FeaturedProducts from "../featuredProducts/FeaturedProducts";

export default function FeaturedProductsSection() {
  return (
    <section className="bg-[#f8f9fc] px-5 py-16 md:py-20">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 flex items-center justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold text-slate-900">
              Featured Products
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Handpicked just for you
            </p>
          </div>

          <Link
            to="/shop"
            className="flex shrink-0 items-center gap-2 text-sm font-semibold text-[#6045df] hover:text-[#3921c7]"
          >
            View All
            <FaArrowRight />
          </Link>
        </div>

        <FeaturedProducts />
      </div>
    </section>
  );
}
