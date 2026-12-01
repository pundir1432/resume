import AnimatedBackground from '@/components/ui/AnimatedBackground';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import ScrollMarquee from '@/components/motion/ScrollMarquee';
import About from '@/components/About';
import Skills from '@/components/Skills';
import Projects from '@/components/Projects';
import Experience from '@/components/Experience';
import Services from '@/components/Services';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import ScrollStoryRail from '@/components/ui/ScrollStoryRail';
import WhatsAppButton from '@/components/ui/WhatsAppButton';
import PageTransition from '@/components/motion/PageTransition';

export default function HomePage() {
  return (
    <div className="relative min-h-screen bg-[#050807] text-zinc-100">
      <AnimatedBackground />
      <Navbar />
      <ScrollStoryRail />
      <WhatsAppButton />
      <PageTransition>
        <main className="relative z-10">
          <Hero />
          <ScrollMarquee />
          <About />
          <Experience />
          <Skills />
          <Projects />
          <Services />
          <Contact />
        </main>
      </PageTransition>
      <Footer />
    </div>
  );
}
