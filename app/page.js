import { HeroSection } from '../components/HeroSection';
import { ServicesSection } from '../components/ServicesSection';
import { DoctorsSection } from '../components/DoctorsSection';
import { AboutSection } from '../components/AboutSection';
import { ContactSection } from '../components/ContactSection';
  
export default function Home() {
  return (
    <>
      <HeroSection />
      <ServicesSection />
      <DoctorsSection />
      <AboutSection />
      <ContactSection />
    </>
  );
}