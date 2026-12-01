import Link from "next/link";
import FogTown from "@/components/FogTown";
import ProfileLinks from "@/components/ProfileLinks";
import ProjectCard from "@/components/ProjectCard";
import { projects } from "@/lib/projects";
import { site } from "@/lib/site";

export default function Home() {
  return (
    <>
      <section className="scene-in relative flex min-h-[92svh] items-end overflow-hidden">
        <FogTown flashlight />
        {/* darken the left and the base so the text stays readable over the fog */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(90deg,rgb(12_11_10/0.85)_0%,rgb(12_11_10/0.45)_45%,transparent_75%),linear-gradient(0deg,#0c0b0a_0%,transparent_30%)]"
        />
        <div className="relative z-10 mx-auto w-full max-w-5xl px-6 pt-32 pb-16">
          <h1>
            <span className="sr-only">Hi, I&apos;m </span>
            {/* each word on its own line, like a title card */}
            <span className="wordmark block text-[clamp(3.75rem,11vw,8.5rem)] leading-[0.85]">
              {site.name.split(" ").map((word) => (
                <span key={word} className="block">
                  {word}
                </span>
              ))}
            </span>
          </h1>
          <p className="type mt-5 text-lg tracking-[0.2em] text-bone uppercase sm:text-2xl">
            {site.role}
          </p>
          <div className="mt-8">
            <ProfileLinks />
          </div>
          <p className="mt-8 max-w-xl text-lg leading-relaxed text-bone/90">{site.intro}</p>
          <div className="mt-8 flex flex-wrap items-center gap-6">
            <Link href="/projects" className="btn btn-blood">
              See my projects
            </Link>
            <span aria-hidden="true" className="type animate-pulse text-sm tracking-[0.3em] text-ash">
              PRESS START
            </span>
          </div>
        </div>
      </section>
      <div className="grate" />

      <section className="mx-auto max-w-5xl px-6 py-20">
        <div className="flex items-end justify-between gap-4 border-b border-rust/50 pb-4">
          <h2 className="headline text-4xl text-bone sm:text-5xl">Selected projects</h2>
          <Link href="/projects" className="type text-sm text-ash uppercase hover:text-rust-hi">
            All projects
          </Link>
        </div>
        <div className="mt-12 grid gap-10 sm:grid-cols-2">
          {projects.slice(0, 4).map((project, i) => (
            <ProjectCard key={project.slug} project={project} index={i} />
          ))}
        </div>
      </section>
    </>
  );
}
