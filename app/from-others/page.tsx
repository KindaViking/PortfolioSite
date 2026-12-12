import type { Metadata } from "next";
import { Board, Bullets, FieldCard, PageTitle, Ph, Polaroid, Tape } from "@/components/board";
import { otherSessions, talks, type BriefTalk, type Talk } from "@/lib/portfolio";

export const metadata: Metadata = { title: "What I learned from others" };

const noteTilts = ["-0.8deg", "0.6deg", "-0.4deg", "0.9deg", "-0.6deg", "0.4deg"];
const cardTilts = ["1deg", "-0.8deg", "0.7deg", "-1deg", "0.5deg", "-0.6deg"];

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
          <article key={t.speaker} className="flex flex-wrap items-start gap-8">
            {/* Left: notes, with the photo pinned underneath */}
            <div className="flex min-w-0 flex-[3_1_460px] flex-col gap-8">
              <div className="legal" style={{ rotate: noteTilts[i % 6] }}>
                <Tape />
                <div className="typed flex justify-between gap-3 text-xs text-[#5a6478] uppercase">
                  <span>Talk {String(i + 1).padStart(2, "0")} · notes I took</span>
                  <span>{t.when}</span>
                </div>
                <h2 className="mt-2 mb-0 font-serif text-[28px] font-bold">{t.speaker}</h2>
                {t.notes ? (
                  <Bullets items={t.notes} />
                ) : (
                  <p className="mt-3.5 mb-0">
                    <Ph label="YOUR NOTES FROM THIS TALK" />
                  </p>
                )}
              </div>
              {t.photo && (
                <div className="w-full max-w-[400px] self-center">
                  <Polaroid src={t.photo.src} alt={t.photo.alt} caption={t.photo.caption} rotate="-1.5deg" />
                </div>
              )}
            </div>

            {/* Right: reflection */}
            <div className="min-w-0 flex-[2_1_340px]">
              <FieldCard
                heading="My reflection"
                rotate={cardTilts[i % 6]}
                fields={[
                  { label: "Key message", value: t.keyMessage },
                  { label: "Something that surprised me", value: t.surprised },
                  { label: "A lesson that challenged my thinking", value: t.challenged },
                  { label: "How it may shape my career decisions", value: t.careerImpact },
                ]}
              />
            </div>
          </article>
        ))}
      </div>

      {/* Shorter talks and other sessions */}
      <section className="mt-16">
        <h2 className="sign mt-0 mb-8 text-2xl">More talks and sessions</h2>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
          {briefTalks.map((t, i) => (
            <article key={t.speaker} className="flex flex-wrap items-start gap-6">
              <div className="legal min-w-0 flex-[2_1_280px]" style={{ rotate: noteTilts[(i + 3) % 6] }}>
                <Tape />
                <div className="typed flex justify-between gap-3 text-xs text-[#5a6478] uppercase">
                  <span>In brief</span>
                  <span>{t.when}</span>
                </div>
                <h3 className="mt-2 mb-0 font-serif text-[21px] font-bold">{t.speaker}</h3>
                <Bullets items={t.brief} />
              </div>
              <div className="w-full max-w-[190px] min-w-0 flex-[1_1_150px] self-center">
                <Polaroid src={t.photo.src} alt={t.photo.alt} caption={t.photo.caption} rotate={cardTilts[i % 6]} />
              </div>
            </article>
          ))}
        </div>

        <div className="mt-12 flex flex-wrap justify-center gap-10">
          {otherSessions.map((p, i) => (
            <div key={p.src} className="w-full max-w-[340px]">
              <Polaroid src={p.src} alt={p.alt} caption={p.caption} rotate={cardTilts[(i + 2) % 6]} />
            </div>
          ))}
        </div>
      </section>
    </Board>
  );
}
