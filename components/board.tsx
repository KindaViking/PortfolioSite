import Image from "next/image";
import { Fragment } from "react";
import { isTodo, type Text } from "@/lib/portfolio";

// Shared pieces of the notice board: the board, pins, tape, Polaroids,
// placeholders and the index cards that hold reflections.

export function Board({ children }: { children: React.ReactNode }) {
  return <div className="board">{children}</div>;
}

export function Pin({ color }: { color?: "green" | "amber" }) {
  return <span aria-hidden="true" className={`pin${color ? ` pin-${color}` : ""}`} />;
}

export function Tape() {
  return <span aria-hidden="true" className="tape" />;
}

// A red dashed [PLACEHOLDER] for anything still to be written.
export function Ph({ label }: { label: string }) {
  return <span className="ph">[{label}]</span>;
}

// Renders a piece of content, or its placeholder if it isn't written yet.
export function Txt({ value }: { value: Text }) {
  return isTodo(value) ? <Ph label={value.todo} /> : <>{value}</>;
}

// Plain text where **double asterisks** mark bold, as in the talk notes.
export function Rich({ text }: { text: string }) {
  const parts = text.split(/\*\*(.+?)\*\*/g);
  return (
    <>
      {parts.map((part, i) => (i % 2 ? <b key={i}>{part}</b> : <Fragment key={i}>{part}</Fragment>))}
    </>
  );
}

export function PageTitle({ title, line }: { title: string; line: string }) {
  return (
    <>
      <h1 className="sign m-0 text-[clamp(1.5rem,4vw,2rem)]">{title}</h1>
      <p className="typed mt-[18px] mb-0 max-w-[760px] text-[17px] leading-relaxed text-cream">{line}</p>
    </>
  );
}

export function SectionSign({ children }: { children: React.ReactNode }) {
  return <h2 className="sign m-0 text-2xl">{children}</h2>;
}

type Field = { label: string; value: Text };

// An index card with a heading and labelled answers.
export function FieldCard({
  heading,
  fields,
  rotate = "1deg",
  pin = "green",
  className = "",
}: {
  heading: string;
  fields: Field[];
  rotate?: string;
  pin?: "green" | "amber" | "red";
  className?: string;
}) {
  return (
    <div className={`idx ${className}`} style={{ rotate }}>
      <Pin color={pin === "red" ? undefined : pin} />
      <h3 className="m-0 font-serif text-[22px] font-bold">{heading}</h3>
      {fields.map((f) => (
        <div key={f.label} className="mt-4">
          <div className="field-label">{f.label}</div>
          <p className="mt-1.5 mb-0 text-base leading-normal">
            <Txt value={f.value} />
          </p>
        </div>
      ))}
    </div>
  );
}

export function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="mt-3 mb-0 flex list-none flex-col gap-2 p-0 text-base leading-normal">
      {items.map((item) => (
        <li key={item} className="flex gap-2.5">
          <span aria-hidden="true" className="mt-2 h-[7px] w-[7px] flex-none bg-ink" />
          <span>
            <Rich text={item} />
          </span>
        </li>
      ))}
    </ul>
  );
}

// A taped-up Polaroid: a real photo with a caption, or a placeholder.
export function Polaroid({
  src,
  alt,
  caption,
  rotate = "-2deg",
  portrait = false,
  wide = false,
}: {
  src?: string;
  alt: string;
  caption?: string;
  rotate?: string;
  portrait?: boolean;
  wide?: boolean;
}) {
  return (
    <figure className={`polaroid m-0 w-full ${caption ? "polaroid-captioned" : ""}`} style={{ rotate }}>
      <Tape />
      {src ? (
        <Image
          src={src}
          alt={alt}
          width={portrait ? 800 : wide ? 1600 : 1400}
          height={portrait ? 1000 : wide ? 900 : 1050}
          sizes={portrait ? "280px" : "(max-width: 768px) 90vw, 480px"}
          className={`block h-auto w-full object-cover ${portrait ? "aspect-[4/5]" : wide ? "aspect-[16/9]" : "aspect-[4/3]"}`}
        />
      ) : (
        <div className="typed flex aspect-[4/3] items-center justify-center bg-[#1c2420] p-3 text-center text-sm text-[#e0a39e]">
          [{alt}]
        </div>
      )}
      {caption && <figcaption className="typed mx-1 mt-2.5 text-sm text-ink">{caption}</figcaption>}
    </figure>
  );
}
