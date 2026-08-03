import type { Metadata } from "next";
import CaseStudy from "@/components/case-study/CaseStudy";
import { getProject } from "@/content/projects";

export const metadata: Metadata = { title: "TherpAI" };

export default function TherpaiPage() {
  return <CaseStudy project={getProject("therpai")!} />;
}
