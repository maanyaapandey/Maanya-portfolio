import Link from "next/link";
import ScrollFade from "@/components/motion/ScrollFade";
import PlaceholderFrame from "@/components/ui/PlaceholderFrame";
import type { Project } from "@/content/projects";

/** Editorial project row — shared by Home and the Projects index. */
export default function ProjectRow({
  project,
  index,
}: {
  project: Project;
  index: number;
}) {
  return (
    <ScrollFade scale>
      <Link
        href={`/projects/${project.slug}`}
        className={`group grid items-center gap-8 lg:grid-cols-2 ${
          index % 2 === 1 ? "lg:[&>*:first-child]:order-2" : ""
        }`}
      >
        <div className="overflow-hidden rounded-2xl">
          <div className="transition-transform duration-500 ease-premium group-hover:scale-[1.03]">
            <PlaceholderFrame
              label={`${project.name} — cover visual (awaiting project assets)`}
            />
          </div>
        </div>
        <div>
          <p className="text-label mb-2">
            {project.category} · {project.year}
          </p>
          <h3 className="text-h3 text-ink">{project.name}</h3>
          <p className="text-body mt-3 text-muted">{project.tagline}</p>
          <span className="mt-5 inline-block font-medium text-accent">
            Read the case study →
          </span>
        </div>
      </Link>
    </ScrollFade>
  );
}
