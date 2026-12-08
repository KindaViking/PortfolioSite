import type { Metadata } from "next";
import Link from "next/link";
import { Board, PageTitle, SectionSign, Tape, Txt } from "@/components/board";
import { development } from "@/lib/portfolio";

export const metadata: Metadata = { title: "How I developed this year" };

const tilts = ["-0.6deg", "0.7deg", "-0.4deg"];

export default function DevelopedPage() {
  return (
    <Board>
      <PageTitle
        title="How I developed this year"
        line="The technical projects I built this year, and what each one taught me."
      />

      <section className="mt-[52px]">
        <SectionSign>Technical projects</SectionSign>
        <div className="mt-10 flex flex-wrap items-start gap-10">
          {development.map((d, i) => (
            <div key={d.project} className="legal min-w-0 flex-[1_1_340px]" style={{ rotate: tilts[i % 3] }}>
              <Tape />
              <h3 className="m-0 font-serif text-2xl font-bold">
                <Link href={`/projects/${d.slug}`} className="hover:text-red">
                  {d.project}
                </Link>
              </h3>
              {[
                ["Situation", d.situation],
                ["Learning", d.learning],
                ["Application", d.application],
                ["Next step", d.nextStep],
              ].map(([label, value]) => (
                <div key={label as string} className="mt-3.5">
                  <div className="field-label">{label as string}</div>
                  <p className="mt-1 mb-0 leading-normal">
                    <Txt value={value} />
                  </p>
                </div>
              ))}
            </div>
          ))}
        </div>
      </section>
    </Board>
  );
}
