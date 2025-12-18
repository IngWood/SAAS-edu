import { Navbar, Footer } from "@/components/layout";
import {
  HeroSection,
  StatsSection,
  ServicesSection,
  AboutSection,
  TestimonialsSection,
  NewsletterSection,
} from "@/components/sections";

export default function Home() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <HeroSection />
      <StatsSection />
      <AboutSection />
      <ServicesSection />
      <TestimonialsSection />
      <NewsletterSection />
      <Footer />
    </div>
  );
}
