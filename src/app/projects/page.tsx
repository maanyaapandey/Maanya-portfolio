import type { Metadata } from "next";
import SectionHeading from "@/components/ui/SectionHeading";
import ProjectRow from "@/components/sections/ProjectRow";
import { projects } from "@/content/projects";

export const metadata: Metadata = { title: "Projects" };

export default function ProjectsPage() {
  return (
    <section className="section">
      <div className="container-wide">
        <SectionHeading label="Case Studies" title="Projects" />
        <div className="flex flex-col gap-20">
          {projects.map((p, idx) => (
            <ProjectRow key={p.slug} project={p} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}
