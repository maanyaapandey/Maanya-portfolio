import type { Metadata } from "next";
import CaseStudy from "@/components/case-study/CaseStudy";
import { getProject } from "@/content/projects";

export const metadata: Metadata = { title: "Booke" };

export default function BookePage() {
  return <CaseStudy project={getProject("booke")!} />;
}
