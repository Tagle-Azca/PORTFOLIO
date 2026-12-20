import { AboutSection } from '@/components/AboutSection';
import { ContactSection } from '@/components/ContactSection';
import { Hero } from '@/components/Hero';
import { SiteFooter } from '@/components/SiteFooter';
import { NuvaChapter } from '@/components/nuva/NuvaChapter';
import { PitwallChapter } from '@/components/pitwall/PitwallChapter';
import { StreakChapter } from '@/components/streak/StreakChapter';
import { WorkflowChapter } from '@/components/workflow/WorkflowChapter';

export default function Home(): React.JSX.Element {
  return (
    <>
      <main id="main" tabIndex={-1}>
        <Hero />
        <PitwallChapter />
        <NuvaChapter />
        <StreakChapter />
        <WorkflowChapter />
        <AboutSection />
        <ContactSection />
      </main>
      <SiteFooter />
    </>
  );
}
