import NewsTicker from "@/components/home/NewsTicker";
import HeroSection from "@/components/home/HeroSection";
import FeaturedPlayers from "@/components/home/FeaturedPlayers";
import HotCards from "@/components/home/HotCards";
import LatestNews from "@/components/home/LatestNews";
import MarketMovers from "@/components/home/MarketMovers";
import CTASection from "@/components/home/CTASection";

export default function HomePage() {
  return (
    <div>
      <NewsTicker />
      <HeroSection />
      <FeaturedPlayers />
      <HotCards />
      <MarketMovers />
      <LatestNews />
      <CTASection />
    </div>
  );
}
