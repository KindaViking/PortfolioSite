"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { site } from "@/lib/site";
import { sections } from "@/lib/sections";

// The menu across the top of every page. The current section is underlined in sign yellow,
// and LinkedIn is always visible, as the Careers Lab brief requires.
export default function Nav() {
  const path = usePathname();

  return (
    <header className="mx-auto flex max-w-[1240px] flex-wrap items-center justify-between gap-x-7 gap-y-3.5 px-8 py-5 text-cream">
      <Link href="/" className="font-serif text-[22px] font-bold">
        {site.name}
      </Link>
      <nav
        aria-label="Portfolio sections"
        className="flex flex-wrap items-center gap-x-[22px] gap-y-2.5 font-cond text-sm font-semibold tracking-[0.12em] uppercase"
      >
        {sections.map((s) => {
          const current = s.href === "/" ? path === "/" : path.startsWith(s.href);
          return (
            <Link
              key={s.href}
              href={s.href}
              aria-current={current ? "page" : undefined}
              className={`pb-[3px] hover:text-[#f0d58a] ${current ? "border-b-2 border-[#f0d58a] text-[#f0d58a]" : ""}`}
            >
              {s.label}
            </Link>
          );
        })}
        <a href={site.linkedin} className="bg-[#c9d6df] px-3 py-1.5 tracking-[0.12em] text-ink hover:bg-[#dbe5ec]">
          LinkedIn ↗
        </a>
      </nav>
    </header>
  );
}
