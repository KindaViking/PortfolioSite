import Link from "next/link";
import Year from "@/components/Year";
import { site } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="mx-auto mt-7 flex max-w-[1240px] flex-wrap justify-between gap-x-7 gap-y-3 px-8 pb-10 text-sm text-[#b8c0b6]">
      <span>
        © <Year /> {site.fullName} ·{" "}
        <a href={`mailto:${site.email}`} className="text-cream hover:underline">
          {site.email}
        </a>
      </span>
      <span className="flex gap-[22px]">
        <a href={site.linkedin} className="text-cream hover:underline">
          LinkedIn
        </a>
        <a href={site.github} className="text-cream hover:underline">
          GitHub
        </a>
        <Link href="/whats-next#ai-declaration" className="text-cream hover:underline">
          AI declaration
        </Link>
      </span>
    </footer>
  );
}
