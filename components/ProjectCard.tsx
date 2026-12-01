import Link from "next/link";
import type { Project } from "@/lib/projects";

// Each project is a typewritten memo taped up on the wall, like the notes you find in old horror games.
export default function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <Link href={`/projects/${project.slug}`} className="note group block px-6 pt-8 pb-6">
      <div aria-hidden="true" className="type flex justify-between text-xs text-ink/60 uppercase">
        <span>Memo No. {String(index + 1).padStart(2, "0")}</span>
        <span>▢ Read</span>
      </div>
      <h3 className="font-title mt-3 text-3xl text-ink group-hover:text-blood">{project.title}</h3>
      <p className="mt-3 text-ink/85">{project.tagline}</p>
      <ul className="type mt-5 flex flex-wrap gap-x-3 gap-y-1 border-t border-dashed border-ink/30 pt-3 text-sm text-ink/70">
        {project.tech.map((t) => (
          <li key={t}>{t}</li>
        ))}
      </ul>
    </Link>
  );
}
