import Link from "next/link";
import { Tape } from "@/components/board";
import type { Project } from "@/lib/projects";

// Each project is a yellow legal-pad page taped up on the board.
export default function ProjectNote({ project, index }: { project: Project; index: number }) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className="legal lift block min-w-0 flex-[1_1_300px]"
      style={{ padding: "28px 28px 24px 56px", rotate: index % 2 ? "0.5deg" : "-0.6deg" }}
    >
      <Tape />
      <div className="typed flex justify-between text-xs text-[#5a6478] uppercase">
        <span>Note No. {String(index + 1).padStart(2, "0")}</span>
        <span aria-hidden="true">Read ›</span>
      </div>
      <h3 className="mt-2.5 mb-0 font-serif text-[28px] font-bold">{project.title}</h3>
      <p className="mt-2.5 mb-0 text-[17px] leading-normal font-medium">{project.tagline}</p>
      <p className="typed mt-[18px] mb-0 border-t border-dashed border-[#8a8f9c] pt-2.5 text-sm text-[#2c4a8a]">
        {project.tech.join(" · ")}
      </p>
    </Link>
  );
}
