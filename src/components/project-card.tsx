"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Github, ExternalLink } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

interface Project {
  title: string;
  description: string;
  image: string;
  technologies: string[];
  githubUrl: string;
  liveUrl: string;
}

interface ProjectCardProps {
  project: Project;
  index: number;
  isInView: boolean;
}

export default function ProjectCard({
  project,
  index,
  isInView,
}: ProjectCardProps) {
  return (
    <motion.div
      className="glass-effect rounded-2xl overflow-hidden group relative hover:bg-white/5 transition-all duration-300"
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.1, delay: index * 0.2 }}
      whileHover={{ scale: 1.02 }}
    >
      <div className="relative overflow-hidden">
        <Image
          src={project.image || "/placeholder.svg"}
          alt={project.title}
          width={500}
          height={300}
          className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-110"
        />
      </div>

      <div className="p-6 sm:p-7 relative z-10">
        <h3 className="font-display text-xl font-bold tracking-tight text-zinc-100 mb-2.5 group-hover:text-blue-300 transition-colors">
          {project.title}
        </h3>

        <p className="text-sm sm:text-[15px] text-zinc-400 mb-5 leading-relaxed">
          {project.description}
        </p>

        <div className="flex flex-wrap gap-2 mb-6">
          {project.technologies.map((tech) => (
            <Badge
              key={tech}
              variant="secondary"
              className="font-mono text-[11px] bg-blue-500/15 text-blue-300 border border-blue-400/20 hover:bg-blue-500/25 transition-colors"
            >
              {tech}
            </Badge>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <Button
            asChild
            variant="outline"
            size="sm"
            className="border-white/15 text-zinc-200 hover:bg-white/10 hover:text-white bg-transparent transition-all duration-300"
          >
            <Link
              href={project.githubUrl}
              target={project.githubUrl !== "#" ? "_blank" : undefined}
              rel={project.githubUrl !== "#" ? "noopener noreferrer" : undefined}
              className="flex items-center space-x-2"
            >
              <Github className="w-4 h-4" />
              <span>GitHub</span>
            </Link>
          </Button>

          <Button
            asChild
            size="sm"
            className="bg-blue-600 hover:bg-blue-500 text-white transition-all duration-300"
          >
            <Link
              href={project.liveUrl}
              target={project.liveUrl !== "#" ? "_blank" : undefined}
              rel={project.liveUrl !== "#" ? "noopener noreferrer" : undefined}
              className="flex items-center space-x-2"
            >
              <ExternalLink className="w-4 h-4" />
              <span>Live Demo</span>
            </Link>
          </Button>
        </div>
      </div>
    </motion.div>
  );
}
