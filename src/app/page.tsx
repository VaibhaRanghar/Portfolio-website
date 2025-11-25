"use client";
import { useEffect, useState } from "react";
import HeroSection from "@/components/hero-section";
import AboutSection from "@/components/about-section";
import SkillsSection from "@/components/skills-section";
import ProjectsSection from "@/components/projects-section";
import ContactSection from "@/components/contact-section";
import LoadingScreen from "@/components/loading-screen";
import { Toaster } from "react-hot-toast";

export default function Portfolio() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div>
      {isLoading && <LoadingScreen />}

      {!isLoading && (
        <>
          <main>
            <HeroSection />
            <AboutSection />
            <SkillsSection />
            <ProjectsSection />
            <ContactSection />
          </main>
        </>
      )}
      <Toaster position="top-center" />
    </div>
  );
}
