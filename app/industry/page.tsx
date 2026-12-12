import type { Metadata } from "next";
import { ActivityNote } from "@/components/ActivityNote";
import { Board, PageTitle, Pin, Txt } from "@/components/board";
import { BriefTalkCard, TalkCard } from "@/components/Talks";
import { industry, industryTalks, tinesHackathon, whopathon } from "@/lib/portfolio";

export const metadata: Metadata = { title: "Professional & industry" };

export default function IndustryPage() {
  return (
    <Board>
      <PageTitle
        title="Professional & industry"
        line="Hackathons with industry partners, an industry talk and my mock interviews."
      />

      {/* Tines hackathon: our entry, then the Q&A with the Tines team */}
      <section className="mt-[52px]">
        <h2 className="sign mt-0 mb-10 text-2xl">Tines × ISE Innovation Challenge</h2>
        <div className="flex flex-col gap-12">
          <ActivityNote a={tinesHackathon.event} i={0} />
          <TalkCard t={tinesHackathon.talk} i={1} label="Q&A with the Tines team · notes I took" />
        </div>
      </section>

      {/* Whopathon */}
      <section className="mt-20">
        <h2 className="sign mt-0 mb-10 text-2xl">The Whopathon</h2>
        <ActivityNote a={whopathon} i={1} wide />
      </section>

      {/* Industry talk and mock interviews */}
      <section className="mt-20">
        <h2 className="sign mt-0 mb-10 text-2xl">Talks & interviews</h2>
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[3fr_2fr]">
          {industryTalks.map((t, i) => (
            <BriefTalkCard key={t.speaker} t={t} i={i} />
          ))}
          <div
            className="idx border-t-2 border-dashed border-[#b98d5f]"
            style={{ rotate: "1.2deg", background: "#f0e4c6" }}
          >
            <Pin />
            <div className="field-label">Mock interviews</div>
            <p className="typed mt-2.5 mb-0 text-[17px] leading-[1.7]">
              {industry.mockInterviews.slots.map((s) => (
                <span key={s} className="block">
                  {s}
                </span>
              ))}
            </p>
            <p className="mt-3 mb-0 text-[15px] leading-normal">
              <Txt value={industry.mockInterviews.note} />
            </p>
          </div>
        </div>
      </section>
    </Board>
  );
}
