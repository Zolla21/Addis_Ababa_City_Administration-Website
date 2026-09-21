
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import QuickAccessSection from "@/components/QuickAccessSection";
import AboutSection from "@/components/AboutSection";
import ServicesSection from "@/components/ServicesSection";
import ProjectsSection from "@/components/ProjectsSection";
import NewsSection from "@/components/NewsSection";
import ImportantNoticesSection from "@/components/ImportantNoticesSection";
import CitizenCTASection from "@/components/CitizenCTASection";
import Footer from "@/components/Footer";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-white">
      <Header />
      <Hero />
      <QuickAccessSection />
      <AboutSection />
      <ServicesSection />
      <ProjectsSection />
      <NewsSection />
      <ImportantNoticesSection />
      <CitizenCTASection />
      <Footer />
    </main>
  );
}

