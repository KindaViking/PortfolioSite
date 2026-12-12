import { Bullets, FieldCard, Ph, Polaroid, Tape } from "@/components/board";
import type { BriefTalk, Talk } from "@/lib/portfolio";

export const noteTilts = ["-0.8deg", "0.6deg", "-0.4deg", "0.9deg", "-0.6deg", "0.4deg"];
export const cardTilts = ["1deg", "-0.8deg", "0.7deg", "-1deg", "0.5deg", "-0.6deg"];

/** A full talk: notes with the photo underneath, and the reflection card beside them. */
export function TalkCard({ t, label, i = 0 }: { t: Talk; label: string; i?: number }) {
  return (
    <article className="flex flex-wrap items-start gap-8">
      <div className="flex min-w-0 flex-[3_1_460px] flex-col gap-8">
        <div className="legal" style={{ rotate: noteTilts[i % 6] }}>
          <Tape />
          <div className="typed flex justify-between gap-3 text-xs text-[#5a6478] uppercase">
            <span>{label}</span>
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
  );
}

/** A shorter talk: a brief note with a small photo. */
export function BriefTalkCard({ t, i = 0 }: { t: BriefTalk; i?: number }) {
  return (
    <article className="flex flex-wrap items-start gap-6">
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
  );
}
