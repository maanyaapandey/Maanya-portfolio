import type { Metadata } from "next";
import CaseStudy from "@/components/case-study/CaseStudy";
import { getProject } from "@/content/projects";

export const metadata: Metadata = { title: "AIvance" };

export default function AivancePage() {
  return <CaseStudy project={getProject("aivance")!} />;
}
