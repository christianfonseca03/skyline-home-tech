import Header from "./components/Header";
import PayLater from "./components/PayLater";
import GoogleReviews from "./components/GoogleReviews";
import HeroSection from "./components/HeroSection";
import MembershipCard from "./components/MembershipCard";
import FAQ from "./components/FAQ";
import SkylineSteps from "./components/SkylineSteps";

export default function Home() {
  return (
    <>
      <Header />
      <main className="pt-20 overflow-x-hidden">
        <HeroSection />
        <SkylineSteps />
        <MembershipCard />
        <PayLater />
        <GoogleReviews />
        <FAQ />
      </main>
    </>
  );
}
