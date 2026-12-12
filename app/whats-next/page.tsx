import type { Metadata } from "next";
import { Board, FieldCard, PageTitle, Pin, SectionSign, Tape, Txt } from "@/components/board";
import { aiDeclaration, goals, lookingBack, plagiarismDeclaration, readingList } from "@/lib/portfolio";

export const metadata: Metadata = { title: "Where am I going next?" };

const goalStyle = [
  { rotate: "-1deg", top: "#9e2f2a", pin: undefined },
  { rotate: "0.8deg", top: "#2f5a46", pin: "green" },
  { rotate: "-0.5deg", top: "#c98a24", pin: "amber" },
  { rotate: "1deg", top: "#5a6478", pin: undefined },
] as const;

export default function WhatsNextPage() {
  return (
    <Board>
      <PageTitle
        title="Where am I going next?"
        line="My goals for the next twelve months, and what I'm reading to get there."
      />

      <section className="mt-[52px]">
        <SectionSign>Goals for the next 12 months</SectionSign>
        <div className="mt-10 grid grid-cols-[repeat(auto-fill,minmax(260px,1fr))] items-start gap-8">
          {goals.map((g, i) => {
            const s = goalStyle[i % 4];
            return (
              <div
                key={i}
                className="idx min-w-0"
                style={{ rotate: s.rotate, borderTop: `6px solid ${s.top}` }}
              >
                <Pin color={s.pin} />
                <div className="typed text-xs text-[#5a6478] uppercase">Goal {i + 1}</div>
                <h3 className="mt-1.5 mb-0 font-serif text-[19px] leading-snug font-bold">
                  <Txt value={g.goal} />
                </h3>
                {[
                  ["Why it matters", g.why],
                  ["Actions", g.actions],
                  ["Target date", g.target],
                ].map(([label, value]) => (
                  <div key={label as string} className="mt-3">
                    <div className="field-label text-[13px]">{label as string}</div>
                    <p className="mt-0.5 mb-0 text-[15px] leading-snug">
                      <Txt value={value} />
                    </p>
                  </div>
                ))}
              </div>
            );
          })}
        </div>
      </section>

      <section className="mt-[68px] flex flex-wrap items-start gap-11">
        <div className="legal min-w-0 flex-[3_1_480px]" style={{ rotate: "-0.5deg" }}>
          <Tape />
          <h2 className="m-0 font-serif text-[26px] font-bold">Reading &amp; resource list</h2>
          <ol className="mt-3 mb-0 list-none p-0 text-base leading-normal">
            {readingList.map((r, i) => (
              <li key={i} className="flex gap-3 border-b border-[#a9b3c8] py-[7px]">
                <span className="typed w-[26px] flex-none text-red">{i + 1}.</span>
                <span>
                  {r.href && typeof r.title === "string" ? (
                    <a href={r.href} className="underline">
                      {r.title}
                    </a>
                  ) : (
                    <Txt value={r.title} />
                  )}{" "}
                  – <Txt value={r.why} />
                </span>
              </li>
            ))}
          </ol>
          <p className="typed mt-2.5 mb-0 text-[13px] text-[#5a6478]">
            5–10 books, podcasts, blogs, newsletters or learning platforms
          </p>
        </div>
        <div className="min-w-0 flex-[2_1_340px]">
          <FieldCard
            heading="Looking back on this module"
            fields={[
              { label: "How my professional identity has evolved", value: lookingBack.identity },
              { label: "The impression I want employers to have of me", value: lookingBack.impression },
              { label: "What still needs developing", value: lookingBack.stillDeveloping },
            ]}
          />
        </div>
      </section>

      <section id="ai-declaration" className="mt-[68px] scroll-mt-8">
        <div className="idx max-w-[760px]" style={{ rotate: "-0.3deg" }}>
          <Pin />
          <h2 className="m-0 font-serif text-[22px] font-bold">Declaration of Generative AI and AI-assisted technologies</h2>
          <p className="mt-3 mb-0 text-base leading-relaxed">
            <Txt value={aiDeclaration} />
          </p>
        </div>
      </section>

      <section id="plagiarism-declaration" className="mt-12 scroll-mt-8">
        <div className="idx max-w-[760px]" style={{ rotate: "0.3deg" }}>
          <Pin />
          <h2 className="m-0 font-serif text-[22px] font-bold">Plagiarism Declaration – ISE 2026</h2>
          <p className="mt-3 mb-0 text-base leading-relaxed">{plagiarismDeclaration.text}</p>
          <p className="typed mt-4 mb-0 text-[15px] leading-[1.8]">
            <span className="block">Signed: {plagiarismDeclaration.signed}</span>
            <span className="block">
              ID: <Txt value={plagiarismDeclaration.id} />
            </span>
          </p>
        </div>
      </section>
    </Board>
  );
}
