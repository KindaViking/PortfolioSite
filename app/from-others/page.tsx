import type { Metadata } from "next";
import { Board, PageTitle, Polaroid } from "@/components/board";
import { BriefTalkCard, TalkCard, cardTilts } from "@/components/Talks";
import { otherSessions, talks, type BriefTalk, type Talk } from "@/lib/portfolio";

export const metadata: Metadata = { title: "What I learned from others" };

const fullTalks = talks.filter((t): t is Talk => !("brief" in t));
const briefTalks = talks.filter((t): t is BriefTalk => "brief" in t);

export default function FromOthersPage() {
  return (
    <Board>
      <PageTitle
        title="What I learned from others"
        line="Notes and reflections from guest speakers, industry talks and workshops this term."
      />

      <div className="mt-12 flex flex-col gap-12">
        {fullTalks.map((t, i) => (
          <TalkCard key={t.speaker} t={t} i={i} label={`Talk ${String(i + 1).padStart(2, "0")} · notes I took`} />
        ))}
      </div>

      {/* Shorter talks and other sessions */}
      <section className="mt-16">
        <h2 className="sign mt-0 mb-8 text-2xl">More talks and sessions</h2>

        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-2">
          {briefTalks.map((t, i) => (
            <BriefTalkCard key={t.speaker} t={t} i={i} />
          ))}
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
            {otherSessions.map((p, i) => (
              <Polaroid key={p.src} src={p.src} alt={p.alt} caption={p.caption} rotate={cardTilts[(i + 2) % 6]} />
            ))}
          </div>
        </div>
      </section>
    </Board>
  );
}
