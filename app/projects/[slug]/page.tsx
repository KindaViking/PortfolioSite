import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Board, Pin, Tape } from "@/components/board";
import { getProject, projects } from "@/lib/projects";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  return project ? { title: project.title, description: project.tagline } : {};
}

const labelColours = ["#cfdcc4", "#c9d6df", "#ead9ab"];

export default async function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();
  const index = projects.indexOf(project);

  return (
    <Board>
      <Link href="/projects" className="sign lift text-[15px]" style={{ padding: "8px 30px" }}>
        ← All projects
      </Link>

      <section className="mt-12 flex flex-wrap items-start gap-14">
        <article
          className="legal min-w-0 flex-[999_1_560px]"
          style={{ rotate: "-0.4deg", padding: "40px 44px 40px 76px" }}
        >
          <Tape />
          <div className="typed flex justify-between text-[13px] text-[#5a6478] uppercase">
            <span>Note No. {String(index + 1).padStart(2, "0")}</span>
            <span>Project file</span>
          </div>
          <h1 className="mt-3.5 mb-0 font-serif text-[clamp(2.25rem,6vw,3.5rem)] leading-[1.1] font-bold">
            {project.title}
          </h1>
          <p className="mt-3.5 mb-0 text-xl leading-normal font-medium">{project.tagline}</p>
          <p className="typed mt-6 mb-0 text-[17px] leading-[30px]">{project.summary}</p>
          <h2 className="mt-8 mb-0 font-serif text-[26px] font-bold">Highlights</h2>
          <ul className="mt-3 mb-0 flex list-none flex-col gap-3.5 p-0 text-lg leading-relaxed">
            {project.details.map((d) => (
              <li key={d} className="flex gap-3.5">
                <span
                  aria-hidden="true"
                  className="mt-[7px] h-3.5 w-3 flex-none bg-fir [clip-path:polygon(50%_0,100%_100%,0_100%)]"
                />
                {d}
              </li>
            ))}
          </ul>
        </article>

        <aside className="flex min-w-0 flex-[1_1_320px] flex-col items-start gap-11">
          <div className="idx w-full" style={{ rotate: "1.2deg" }}>
            <Pin />
            <h2 className="m-0 font-serif text-2xl font-bold">Built with</h2>
            <ul className="mt-6 mb-0 flex list-none flex-wrap gap-2.5 p-0">
              {project.tech.map((t, i) => (
                <li
                  key={t}
                  className="lbl"
                  style={{ background: labelColours[i % 3], rotate: `${[-1, 1, 0][i % 3]}deg` }}
                >
                  {t}
                </li>
              ))}
            </ul>
          </div>

          {project.repo && (
            <a href={project.repo} className="ticket lift ml-3" style={{ rotate: "-2deg" }}>
              View code on GitHub →
            </a>
          )}
          {project.live && (
            <a
              href={project.live}
              className="ticket lift ml-3"
              style={{ rotate: "1.5deg", background: "#2f5a46" }}
            >
              Visit the site →
            </a>
          )}
        </aside>
      </section>
    </Board>
  );
}
