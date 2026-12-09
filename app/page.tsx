import Link from "next/link";
import { Board, Pin, Polaroid, SectionSign } from "@/components/board";
import ProjectNote from "@/components/ProjectNote";
import { about } from "@/lib/portfolio";
import { projects } from "@/lib/projects";
import { sections } from "@/lib/sections";
import { site } from "@/lib/site";
import { tools } from "@/lib/tools";

const stickyColours = ["#cfdcc4", "#c9d6df", "#ead9ab"];

export default function Home() {
  return (
    <Board>
      <section className="flex flex-wrap items-start gap-[52px]">
        <div className="flex min-w-0 flex-[1_1_460px] flex-col items-start gap-[34px]">
          {/* name card */}
          <div className="idx idx-lined" style={{ rotate: "-1.2deg", padding: "32px 40px 28px" }}>
            <Pin />
            <h1 className="m-0 font-serif text-[clamp(3rem,8vw,4.25rem)] leading-[1.05] font-bold">
              Callum
              <br />
              Bourke
            </h1>
            <p className="typed mt-3 mb-0 text-lg tracking-[0.08em] text-red uppercase">{site.role}</p>
          </div>

          {/* contact sticky notes */}
          <div className="flex flex-wrap gap-5 pl-1.5">
            <a href={site.linkedin} className="sticky lift" style={{ background: "#c9d6df", rotate: "-1.5deg" }}>
              <Pin color="amber" />
              LinkedIn ↗
              <div className="typed mt-1 text-[13px] tracking-normal normal-case">linkedin.com/in/bourkedev</div>
            </a>
            <a href={site.github} className="sticky lift" style={{ background: "#cfdcc4", rotate: "2deg" }}>
              <Pin color="green" />
              GitHub ↗
              <div className="typed mt-1 text-[13px] tracking-normal normal-case">github.com/KindaViking</div>
            </a>
            <a href={`mailto:${site.email}`} className="sticky lift" style={{ background: "#ead9ab", rotate: "-0.5deg" }}>
              <Pin />
              Email
              <div className="typed mt-1 text-[13px] tracking-normal normal-case">{site.email}</div>
            </a>
          </div>

          {/* bio */}
          <div className="idx max-w-[560px]" style={{ rotate: "0.6deg", background: "#f4efe2" }}>
            <Pin color="green" />
            <h2 className="m-0 font-serif text-[22px] font-bold">About me</h2>
            <p className="typed mt-3.5 mb-0 text-base leading-[1.65]">{about.bio}</p>
            <blockquote className="mx-0 mt-[18px] mb-0 border-l-4 border-fir bg-fir/8 px-4 py-3">
              <p className="m-0 font-serif text-base leading-normal italic">“{about.quote.text}”</p>
              <p className="typed mt-1.5 mb-0 text-sm">― {about.quote.by}</p>
            </blockquote>
          </div>

          <a href={site.cv} className="ticket lift ml-3" style={{ rotate: "-2deg" }}>
            Download my CV ↓
          </a>
        </div>

        <div className="flex min-w-0 flex-[1_1_400px] flex-col items-stretch gap-10">
          <div className="w-full max-w-[280px] self-center">
            <Polaroid src={about.photo.src} alt={about.photo.alt} rotate="2deg" portrait />
          </div>

          <div className="idx" style={{ rotate: "-1deg" }}>
            <Pin color="amber" />
            <h2 className="m-0 font-serif text-[22px] font-bold">Key skills</h2>
            <ul className="mt-[18px] mb-0 flex list-none flex-wrap gap-2.5 p-0">
              {tools.map((t, i) => (
                <li
                  key={t}
                  className="lbl"
                  style={{ background: stickyColours[i % 3], rotate: `${[-1, 1, 0][i % 3]}deg` }}
                >
                  {t}
                </li>
              ))}
            </ul>
          </div>

          <div className="idx" style={{ rotate: "1.2deg" }}>
            <Pin />
            <h2 className="m-0 font-serif text-[22px] font-bold">Career interests</h2>
            <p className="mt-3 mb-0 text-base leading-relaxed">{about.careerInterests}</p>
          </div>
        </div>
      </section>

      <section className="mt-[84px] flex flex-wrap items-start justify-between gap-12">
        <div className="min-w-0 flex-[1_1_560px]">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <SectionSign>Selected projects</SectionSign>
            <Link href="/projects" className="sign lift text-[15px]" style={{ padding: "8px 30px" }}>
              All projects →
            </Link>
          </div>
          <div className="mt-11 flex flex-wrap gap-10">
            {projects.map((p, i) => (
              <ProjectNote key={p.slug} project={p} index={i} />
            ))}
          </div>
        </div>

        {/* signpost to the other sections */}
        <div className="flex-[0_0_320px] max-sm:flex-auto">
          <h2 className="sign mt-0 mb-[34px] text-2xl">Explore</h2>
          <div className="relative pt-1.5">
            <span
              aria-hidden="true"
              className="absolute top-0 -bottom-[30px] left-[146px] w-6 border-2 border-[#2a1c10] bg-[#4a3220]"
            />
            <nav aria-label="Explore the portfolio" className="relative flex flex-col gap-2.5">
              {sections.slice(1).map((s, i) => (
                <Link
                  key={s.href}
                  href={s.href}
                  className={`sign sign-arrow lift ${i % 2 ? "sign-left" : "sign-right"}`}
                >
                  {s.label}
                </Link>
              ))}
            </nav>
          </div>
        </div>
      </section>
    </Board>
  );
}
