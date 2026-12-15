import { AboutSection } from '@/components/landing/AboutSection';
import { ContactSection } from '@/components/landing/ContactSection';
import { HelperSection } from '@/components/landing/HelperSection';
import { HeroSection } from '@/components/landing/HeroSection';
import { WorkflowSection } from '@/components/landing/WorkflowSection';
import { Footer } from '@/components/layout/Footer';
import { Navbar } from '@/components/layout/Navbar';

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <AboutSection />
        <WorkflowSection />
        <HelperSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
