import Header from "@/components/Header";
import Hero from "@/components/Hero";
import InteractiveMenu from "@/components/InteractiveMenu";
import SnacksSection from "@/components/SnacksSection";
import GallerySection from "@/components/GallerySection";
import BookingSection from "@/components/BookingSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-ink text-paper">
      <Header />
      <Hero />
      <InteractiveMenu />
      <SnacksSection />
      <GallerySection />
      <BookingSection />
      <Footer />
    </main>
  );
}
