import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import ScamCheckerCard from "./components/ScamCheckerCard";
import FeaturesSection from "./components/FeaturesSection";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Navbar />
      <HeroSection />

      <main className="flex-1">
        <div className="max-w-6xl mx-auto px-4 -mt-10">
          <ScamCheckerCard />
        </div>

        <FeaturesSection />
      </main>

      <Footer />
    </div>
  );
}
