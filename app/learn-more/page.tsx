import type { Metadata } from "next";
import { Board, PageTitle, Pin, SectionSign, Tape, Txt } from "@/components/board";
import { learnMore } from "@/lib/portfolio";

export const metadata: Metadata = { title: "Learn more" };

const pins = [undefined, "green", "amber"] as const;
const tilts = ["-1deg", "0.8deg", "-0.4deg"];

export default function LearnMorePage() {
  return (
    <Board>
      <PageTitle title="Learn more" line="My professional identity, values, strengths and where I want to go." />

      <section className="mt-[52px] flex flex-wrap items-start gap-11">
        <div className="legal min-w-0 flex-[1_1_360px]" style={{ rotate: "-0.8deg" }}>
          <Tape />
          <div className="typed text-xs text-[#5a6478] uppercase">From my notes</div>
          <h2 className="mt-2 mb-0 font-serif text-2xl font-bold">Who would I like to be as a software engineer?</h2>
          <p className="typed mt-3 mb-0 text-[19px] leading-7">{learnMore.whoIWantToBe}</p>
        </div>

        <div className="idx min-w-0 flex-[2_1_480px]" style={{ rotate: "0.8deg" }}>
          <Pin color="green" />
          <h2 className="m-0 font-serif text-[22px] font-bold">Key strengths</h2>
          <p className="mt-2.5 mb-0 text-base leading-relaxed">{learnMore.strengths}</p>
          <h2 className="mt-[22px] mb-0 font-serif text-[22px] font-bold">Aspirations</h2>
          <p className="mt-2.5 mb-0 text-base leading-relaxed">{learnMore.aspirations}</p>
        </div>
      </section>

      <section className="mt-16">
        <SectionSign>My three values</SectionSign>
        <div className="mt-10 flex flex-wrap items-start gap-9">
          {learnMore.values.map((v, i) => (
            <div key={v.name} className="idx min-w-0 flex-[1_1_300px]" style={{ rotate: tilts[i] }}>
              <Pin color={pins[i]} />
              <h3 className="m-0 font-sign text-[30px] font-bold tracking-[0.04em] text-red uppercase">{v.name}</h3>
              {[
                ["Why it matters to me", v.why],
                ["An example", v.example],
                ["How it shapes how I work with others", v.withOthers],
              ].map(([label, value]) => (
                <div key={label as string} className="mt-3.5">
                  <div className="field-label">{label as string}</div>
                  <p className="mt-1.5 mb-0 leading-normal">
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
