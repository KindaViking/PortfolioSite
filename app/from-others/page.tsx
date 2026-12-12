import type { Metadata } from "next";
import {
  Board,
  Bullets,
  FieldCard,
  PageTitle,
  Ph,
  Polaroid,
  Tape,
} from "@/components/board";
import { otherSessions, talks } from "@/lib/portfolio";

export const metadata: Metadata = { title: "What I learned from others" };

const noteTilts = [
  "-0.8deg",
  "0.6deg",
  "-0.4deg",
  "0.9deg",
  "-0.6deg",
  "0.4deg",
];
const cardTilts = ["1deg", "-0.8deg", "0.7deg", "-1deg", "0.5deg", "-0.6deg"];

export default function FromOthersPage() {
  return (
    <Board>
      <PageTitle
        title="What I learned from others"
        line="Notes and reflections from guest speakers, industry talks and workshops this term."
      />

      <div className="mt-14 flex flex-col gap-16">
        {talks.map((t, i) =>
          "brief" in t ? (
            <article
              key={t.speaker}
              className="flex flex-wrap items-center gap-9 px-[4%]"
            >
              <div
                className="legal min-w-0 flex-[3_1_420px]"
                style={{ rotate: noteTilts[i % 6] }}
              >
                <Tape />
                <div className="typed flex justify-between gap-3 text-xs text-[#5a6478] uppercase">
                  <span>Talk {String(i + 1).padStart(2, "0")} · in brief</span>
                  <span>{t.when}</span>
                </div>
                <h2 className="mt-2 mb-0 font-serif text-[22px] font-bold">
                  {t.speaker}
                </h2>
                <Bullets items={t.brief} />
              </div>
              <div className="min-w-0 max-w-[300px] flex-[1_1_240px]">
                <Polaroid
                  src={t.photo.src}
                  alt={t.photo.alt}
                  caption={t.photo.caption}
                  rotate={cardTilts[i % 6]}
                />
              </div>
            </article>
          ) : (
            <article
              key={t.speaker}
              className="flex flex-wrap items-start gap-9"
            >
              <div
                className="legal min-w-0 flex-[3_1_480px]"
                style={{ rotate: noteTilts[i % 6] }}
              >
                <Tape />
                <div className="typed flex justify-between gap-3 text-xs text-[#5a6478] uppercase">
                  <span>
                    Talk {String(i + 1).padStart(2, "0")} · notes I took
                  </span>
                  <span>{t.when}</span>
                </div>
                <h2 className="mt-2 mb-0 font-serif text-[28px] font-bold">
                  {t.speaker}
                </h2>
                {t.notes ? (
                  <Bullets items={t.notes} />
                ) : (
                  <p className="mt-3.5 mb-0">
                    <Ph label="YOUR NOTES FROM THIS TALK" />
                  </p>
                )}
              </div>

              <div className="flex min-w-0 flex-[2_1_340px] flex-col gap-10">
                <FieldCard
                  heading="My reflection"
                  rotate={cardTilts[i % 6]}
                  fields={[
                    { label: "Key message", value: t.keyMessage },
                    {
                      label: "Something that surprised me",
                      value: t.surprised,
                    },
                    {
                      label: "A lesson that challenged my thinking",
                      value: t.challenged,
                    },
                    {
                      label: "How it may shape my career decisions",
                      value: t.careerImpact,
                    },
                  ]}
                />
                {t.photo && (
                  <Polaroid
                    src={t.photo.src}
                    alt={t.photo.alt}
                    caption={t.photo.caption}
                    rotate="-1.5deg"
                  />
                )}
              </div>
            </article>
          ),
        )}
      </div>

      <section className="mt-20">
        <h2 className="sign m-0 inline-block font-serif text-2xl">
          Other sessions this term
        </h2>
        <div className="mt-10 grid grid-cols-[repeat(auto-fill,minmax(260px,1fr))] gap-10">
          {otherSessions.map((p, i) => (
            <Polaroid
              key={p.src}
              src={p.src}
              alt={p.alt}
              caption={p.caption}
              rotate={cardTilts[i % 6]}
            />
          ))}
        </div>
      </section>
    </Board>
  );
}
