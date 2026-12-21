"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowDown, Github, Linkedin, Mail } from "lucide-react";

export default function HeroSection() {
  const scrollToNext = () => {
    document.getElementById("about")?.scrollIntoView({ behavior: "smooth" });
  };
  const scrollToProjects = () => {
    document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
  };

  const scrollToContact = () => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      className="min-h-screen flex items-center justify-center relative pt-20">
      <div className="max-w-7xl mx-auto px-6 text-center relative z-10">
        <motion.div
          className="mb-10"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <p className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-white/10 bg-white/[0.04] font-mono text-xs uppercase tracking-[0.2em] text-blue-300 mb-6">
            Full-Stack Developer
          </p>

          <motion.h1
            className="font-display text-5xl sm:text-7xl md:text-8xl font-bold tracking-[-0.035em] leading-[1.02] mb-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
          >
            <span className="text-gradient">Vaibhav</span>
            <br />
            <motion.span
              className="text-zinc-100"
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 1 }}
            >
              Ranghar
            </motion.span>
          </motion.h1>

          <motion.p
            className="text-lg sm:text-xl md:text-2xl text-zinc-300 leading-relaxed mb-8 max-w-2xl mx-auto font-normal"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.2 }}
          >
            Building fast, thoughtful{" "}
            <span className="text-blue-300 font-semibold">
              Modern Web Experiences
            </span>{" "}
            with React, Next.js, and TypeScript.
          </motion.p>
        </motion.div>

        <motion.div
          className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.5 }}
        >
          <Button
            onClick={scrollToContact}
            size="lg"
            className="bg-blue-600 hover:bg-blue-500 text-white px-8 py-6 rounded-full text-base font-semibold tracking-tight transition-all duration-300"
          >
            {"Let's"} Work Together
          </Button>
          <Button
            variant="outline"
            size="lg"
            onClick={scrollToProjects}
            className="border-white/15 text-zinc-200 hover:bg-white/10 hover:text-white px-8 py-6 rounded-full text-base font-medium tracking-tight bg-transparent transition-all duration-300"
          >
            View My Work
          </Button>
        </motion.div>

        <motion.div
          className="flex justify-center space-x-6 mb-16"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.8 }}
        >
          {[
            { icon: Github, href: "https://github.com/VaibhaRanghar" },
            {
              icon: Linkedin,
              href: "https://www.linkedin.com/in/vaibhav-ranghar-355081294/",
            },
            { icon: Mail, href: "mailto:vaibhavranghar150@gmail.com" },
          ].map(({ icon: Icon, href }, index) => (
            <motion.a
              key={index}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 glass-effect rounded-full hover:bg-white/10 transition-all duration-300"
              whileHover={{ scale: 1.1, y: -5 }}
              whileTap={{ scale: 0.95 }}
            >
              <Icon className="w-6 h-6" />
            </motion.a>
          ))}
        </motion.div>

        <motion.button
          onClick={scrollToNext}
          className="animate-bounce hover:text-blue-400 transition-colors duration-300"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 2 }}
        >
          <ArrowDown className="w-8 h-8 text-gray-400" />
        </motion.button>
      </div>
    </section>
  );
}
