import HeroNavbar from "@/components/HeroNavbar";
import Blog from "@/components/Blog";

export const metadata = {
  title: "Insights & Projects | Shama Landscape Architects Blog",
  description:
    "Read articles, news, and project stories from Shama Landscape Architects — featuring design tips, sustainability insights, and updates from Kenya and East Africa.",
  keywords: [
    "landscape architecture blog",
    "Kenya design news",
    "sustainability blog",
    "architecture updates",
  ],
};

export default function BlogPage() {
  return (
    <>
      <HeroNavbar />
      <Blog />
    </>
  );
}
