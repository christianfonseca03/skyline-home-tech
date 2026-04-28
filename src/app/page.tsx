import Header from "./components/Header";
import PayLater from "./components/PayLater";
import GoogleReviews from "./components/GoogleReviews";
import HeroSection from "./components/HeroSection";
import HeroHighlights from "./components/HeroHighlights";
import MembershipCard from "./components/MembershipCard";
import FAQ from "./components/FAQ";
import HomePageCategories from "./components/homePageCategories";
import SkylineSteps from "./components/SkylineSteps";
export default function Home() {
  return (
    <>
      <Header />
      <main className="pt-20 overflow-x-hidden">
        <HeroSection />
        <HeroHighlights />
        <HomePageCategories />
        <SkylineSteps/>
        <MembershipCard />
        <PayLater />
        <GoogleReviews />
        <FAQ />
      </main>
    </>
  );
}
