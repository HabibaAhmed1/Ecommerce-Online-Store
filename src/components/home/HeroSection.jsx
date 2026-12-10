
import { Link } from "react-router-dom";
import { WiStars } from "react-icons/wi";

export default function HeroSection() {
  return (
    <section
      className="relative flex min-h-[574px] w-full items-center overflow-hidden bg-gradient-to-r from-[#34318c] via-[#4036b7] to-[#4936d5] px-6 py-20 md:px-[7.5%]"
      style={{
        backgroundImage: `
          linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px),
          linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px),
          linear-gradient(110deg, #34318c, #4936d5)
        `,
        backgroundSize: "40px 40px, 40px 40px, 100% 100%",
      }}
    >
      <div className="relative z-10 max-w-[550px]">

        <p className="mb-5 flex items-center gap-2 text-sm font-semibold !text-white">
          <WiStars className="text-2xl !text-white" />
          Premium Shopping Experience
        </p>

        <h1 className="mb-6 text-4xl font-bold leading-[1.02] tracking-tight !text-white md:text-[60px]">
          Shop the future,
          <br />
          delivered today
        </h1>

        <p className="mb-8 max-w-[500px] text-base leading-7 !text-white/90 md:text-lg">
          Discover premium products at unbeatable prices. Fast delivery, easy
          returns, and exceptional quality.
        </p>

        <div className="flex flex-wrap gap-4">

          {/* Shop Now */}
          <Link
            to="/shop"
            className="rounded-lg bg-white px-6 py-3.5 font-semibold !text-[#4936d5] transition hover:bg-purple-50"
          >
            Shop Now
          </Link>

          {/* View Categories */}
          <a
            href="#categories"
            className="rounded-lg border border-white/30 px-6 py-3.5 font-semibold !text-white transition hover:bg-white/10"
          >
            View Categories
          </a>

        </div>
      </div>
    </section>
  );
}
