import HeroNavbar from "@/components/HeroNavbar";
import HeroSection from "@/components/HeroSection";
import AboutUs from "@/components/AboutUs";
import Services from "@/components/Services";
import CompanyProfile from "@/components/CompanyProfile";
import Sustainability from "@/components/Sustainability";

export const metadata = {
  title: "Shama Landscape Architects | Imagine it. Build it. Have it.",
  description:
    "Shama Landscape Architects in Kakamega, Kenya — specialists in landscape design, planning, and sustainable outdoor architecture. We create timeless, eco-friendly environments that inspire.",
};

export default function Home() {
  return (
    <main className="overflow-x-hidden">
      {/* Global Navbar */}
      <HeroNavbar />

      {/* Hero Section */}
      <HeroSection />

      {/* About Section */}
      <AboutUs />

      {/* Services Section */}
      <section id="services">
        <Services />
      </section>

      {/* Company Profile Section */}
      <section id="company-profile">
        <CompanyProfile />
      </section>

      {/* Sustainability & Innovation Section */}
      <section id="sustainability">
        <Sustainability />
      </section>
    </main>
  );
}
