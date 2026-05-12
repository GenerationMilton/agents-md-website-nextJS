import { About } from "@/components/site/About";
import { Career } from "@/components/site/Career";
import { Hero } from "@/components/site/Hero";
import { Portfolio } from "@/components/site/Portfolio";
import { SiteFooter } from "@/components/site/SiteFooter";
import { SiteNav } from "@/components/site/SiteNav";
import { Skills } from "@/components/site/Skills";
import { DigitalTwinChat } from "@/components/site/DigitalTwinChat";

export default function Home() {
  return (
    <div className="mesh-bg relative min-h-screen">
      <a
        href="#about"
        className="focus-ring sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-[var(--bg-card)] focus:px-4 focus:py-2 focus:text-sm focus:text-[var(--text)]"
      >
        Skip to content
      </a>
      <div className="noise" aria-hidden />
      <div className="relative z-10">
        <SiteNav />
        <main>
          <Hero />
          <About />
          <Skills />
          <Career />
          <Portfolio />
        </main>
        <SiteFooter />
        <DigitalTwinChat />
      </div>
    </div>
  );
}
