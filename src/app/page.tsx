import { AboutSection } from '@/components/landing/AboutSection';
import { ContactSection } from '@/components/landing/ContactSection';
import { HelperSection } from '@/components/landing/HelperSection';
import { HeroSection } from '@/components/landing/HeroSection';
import { WorkflowSection } from '@/components/landing/WorkflowSection';
import { Navbar } from '@/components/layout/Navbar';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-bg text-ink">
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <WorkflowSection />
        <HelperSection />
        <ContactSection />
      </main>
    </div>
  );
}
