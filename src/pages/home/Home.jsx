
import HeroSection from "../../components/home/HeroSection";
import CategoriesSection from "../../components/home/CategoriesSection";
import FeaturedProductsSection from "../../components/home/FeaturedProductsSection";
import HowItWorksSection from "../../components/home/HowItWorksSection";
import NewsletterSection from "../../components/home/NewsletterSection";

export default function Home() {
  return (
    <main className="w-full min-w-0 bg-white transition-colors duration-200 dark:bg-[#0f1424]">
      <HeroSection />

      <div id="categories" className="scroll-mt-20">
        <CategoriesSection />
      </div>

      <FeaturedProductsSection />
      <HowItWorksSection />
      <NewsletterSection />
    </main>
  );
}
