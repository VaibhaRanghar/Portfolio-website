import HeroSection from "@/components/hero-section";
import AboutSection from "@/components/about-section";
import SkillsSection from "@/components/skills-section";
import ProjectsSection from "@/components/projects-section";
import ContactSection from "@/components/contact-section";
import { Toaster } from "react-hot-toast";

const SITE_URL = "https://vaibhav-ranghar-portfolio.vercel.app";

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Vaibhav Ranghar",
  jobTitle: "Full-Stack Developer",
  url: SITE_URL,
  image: `${SITE_URL}/logo.png`,
  email: "mailto:vaibhavranghar150@gmail.com",
  sameAs: [
    "https://github.com/VaibhaRanghar",
    "https://www.linkedin.com/in/vaibhav-ranghar-355081294/",
    "https://www.instagram.com/vaibhav.12r/",
  ],
  knowsAbout: [
    "Next.js",
    "React",
    "TypeScript",
    "JavaScript",
    "Tailwind CSS",
    "Node.js",
    "Express.js",
    "PostgreSQL",
    "MongoDB",
  ],
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Vaibhav Ranghar — Full-Stack Developer",
  url: SITE_URL,
};

export default function Portfolio() {
  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
      />
      <HeroSection />
      <AboutSection />
      <SkillsSection />
      <ProjectsSection />
      <ContactSection />
      <Toaster position="top-center" />
    </div>
  );
}
