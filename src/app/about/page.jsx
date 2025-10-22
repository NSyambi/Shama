import HeroNavbar from "@/components/HeroNavbar";
import AboutUs from "@/components/AboutUs";

export const metadata = {
  title: "About Us | Shama Landscape Architects",
  description:
    "Learn about Shama Landscape Architects — our story, mission, and commitment to creating sustainable landscapes that connect people and nature.",
  keywords: [
    "about shama landscape architects",
    "landscape design firm Kenya",
    "Kenyan Landscape architects",
    "sustainable design team",
  ],
};

export default function AboutPage() {
  return (
    <main>
      <HeroNavbar />
      <AboutUs />
    </main>
  );
}
