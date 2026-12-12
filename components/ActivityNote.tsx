import { Polaroid, Rich, Tape, Txt } from "@/components/board";
import { isTodo, type Activity } from "@/lib/portfolio";

const noteTilts = ["-0.6deg", "0.5deg", "-0.4deg"];
const photoTilts = ["1.6deg", "-1.8deg", "1.6deg"];

/** An activity or event: a legal-pad note with its photo beside it. */
export function ActivityNote({ a, i = 0, wide = false }: { a: Activity; i?: number; wide?: boolean }) {
  return (
    <article className="flex flex-wrap items-start gap-9">
      <div className="legal min-w-0 flex-[3_1_460px]" style={{ rotate: noteTilts[i % 3] }}>
        <Tape />
        <h2 className="m-0 font-serif text-[26px] font-bold">{a.title}</h2>
        <p className="mt-2.5 mb-0 text-[17px] leading-normal">
          <Rich text={a.summary} />
        </p>
        {[
          ["My contribution", a.contribution],
          ["The impact on others", a.impactOnOthers],
          ["The impact on my own development", a.impactOnMe],
          ["Skills I gained", a.skills],
        ].map(([label, value]) => (
          <div key={label as string} className="mt-3.5">
            <div className="field-label">{label as string}</div>
            <p className="mt-1 mb-0 leading-normal">
              <Txt value={value} />
            </p>
          </div>
        ))}
      </div>
      <div className="min-w-0 flex-[2_1_300px]">
        {isTodo(a.photo) ? (
          <Polaroid alt={a.photo.todo} rotate={photoTilts[i % 3]} />
        ) : (
          <Polaroid src={a.photo.src} alt={a.photo.alt} caption={a.photo.caption} rotate={photoTilts[i % 3]} wide={wide} />
        )}
      </div>
    </article>
  );
}
