import Layout from "@/react-app/components/Layout";
import HeroSection from "@/react-app/components/HeroSection";
import ServicesSection from "@/react-app/components/ServicesSection";
import AboutSection from "@/react-app/components/AboutSection";
import WhyUsSection from "@/react-app/components/WhyUsSection";
import TestimonialsSection from "@/react-app/components/TestimonialsSection";
import ContactSection from "@/react-app/components/ContactSection";

export default function HomePage() {
  return (
    <Layout noPadding>
      <HeroSection />
      <ServicesSection />
      <AboutSection />
      <WhyUsSection />
      <TestimonialsSection />
      <ContactSection />
    </Layout>
  );
}
