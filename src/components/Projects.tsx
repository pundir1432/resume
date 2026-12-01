"use client";

import * as React from "react";
import { PROJECTS, type ProjectItem } from "@/data/portfolio";
import SectionHeading from "@/components/ui/SectionHeading";
import SectionDivider from "@/components/ui/SectionDivider";
import Reveal from "@/components/motion/Reveal";
import FeaturedProject from "@/components/FeaturedProject";
import ProjectDetailModal from "@/components/ProjectDetailModal";
import ProjectCarousel3D from "@/components/ProjectCarousel3D";

export function Projects() {
  const [selectedProject, setSelectedProject] =
    React.useState<ProjectItem | null>(null);

  const secondaryProjects = PROJECTS.filter((p) => !p.featured);

  return (
    <>
      <FeaturedProject onOpenProject={setSelectedProject} />

      <section id="projects" className="relative py-14 sm:py-24 lg:py-28">
        <SectionDivider className="mx-auto mb-12 sm:mb-16 lg:mb-20 max-w-6xl" />

        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <SectionHeading
            chapter="05B"
            eyebrow="More Real Projects"
            title="Production platforms & web applications"
            highlightWords={["Production", "platforms"]}
            description="Every project below comes directly from my work at Rowthtech—spanning real-time auctions, booking portals, employee workflows, and e-commerce."
          />
        </div>

        {/* Full-bleed continuous 3D perspective carousel */}
        <Reveal variant="zoom-blur" delay={120} duration={800}>
          <ProjectCarousel3D
            projects={secondaryProjects}
            onOpenProject={setSelectedProject}
          />
        </Reveal>
      </section>

      <ProjectDetailModal
        project={selectedProject}
        projects={PROJECTS}
        onClose={() => setSelectedProject(null)}
        onSelectProject={setSelectedProject}
      />
    </>
  );
}

export default Projects;
