"use client";
import { useTheme } from "@/hooks/useTheme";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ScrollProgress } from "@/components/layout/ScrollProgress";
import { Hero } from "@/components/hero/Hero";
import { Particles } from "@/components/hero/Particles";
import { About } from "@/components/about/About";
import { Philosophy } from "@/components/about/Philosophy";
import { ValueProp } from "@/components/about/ValueProp";
import { Skills } from "@/components/skills/Skills";
import { DSASection } from "@/components/skills/DSASection";
import { Experience } from "@/components/experience/Experience";
import { Projects } from "@/components/projects/Projects";
import { Achievements } from "@/components/achievements/Achievements";
import { Contact } from "@/components/contact/Contact";
import { Loader } from "@/components/shared/Loader";
import { useState, useEffect } from "react";

export default function Home() {
  const { theme, toggleTheme } = useTheme();
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 2500);
    return () => clearTimeout(t);
  }, []);

  return (
    <div data-theme={theme} style={{ background: "var(--bg)", minHeight: "100vh", transition: "background .3s ease" }}>
      <Loader done={loaded} />
      <Particles />
      <ScrollProgress />
      <Navbar theme={theme} toggleTheme={toggleTheme} />
      <main>
        <Hero />
        <About />
        <Philosophy />
        <ValueProp />
        <Skills />
        <DSASection />
        <Experience />
        <Projects />
        <Achievements />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
