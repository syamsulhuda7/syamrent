import CTASection from "./components/CTASection";
import Features from "./components/Features";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import Navbar from "./components/Navbar";
import Testimonials from "./components/Tesstimonials";
import VehicleList from "./components/VehicleList";

function App() {
  return (
    <div className="font-inter bg-gray-50 text-gray-900">
      <Navbar />
      <Hero />
      <Features />
      <VehicleList />
      <Testimonials />
      <CTASection />
      <Footer />
    </div>
  );
}

export default App;
