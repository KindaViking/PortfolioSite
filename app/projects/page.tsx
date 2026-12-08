import type { Metadata } from "next";
import { Board, PageTitle } from "@/components/board";
import ProjectNote from "@/components/ProjectNote";
import { projects } from "@/lib/projects";

export const metadata: Metadata = { title: "Projects" };

export default function ProjectsPage() {
  return (
    <Board>
      <PageTitle title="Projects" line="Things I've built, from Linux tooling to web apps." />
      <div className="mt-14 flex flex-wrap gap-10">
        {projects.map((p, i) => (
          <ProjectNote key={p.slug} project={p} index={i} />
        ))}
      </div>
    </Board>
  );
}
