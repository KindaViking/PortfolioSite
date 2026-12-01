import Year from "@/components/Year";
import { projects } from "@/lib/projects";
import { site } from "@/lib/site";
import { tools } from "@/lib/tools";

// A rusted status panel: typed readouts of the site's real numbers, and a pocket radio hissing static.
// The counts come from the site's real data, so they stay accurate as you add things.
function Readout({ label, value }: { label: string; value: string | number }) {
  return (
    <div className="flex flex-col items-center justify-center px-4 py-3">
      <span className="type text-3xl leading-none text-bone">{value}</span>
      <span className="type mt-1.5 text-xs text-ash uppercase">{label}</span>
    </div>
  );
}

const bars = [0.1, 0.25, 0, 0.15, 0.3, 0.05, 0.2];

export default function Footer() {
  const contacts = [
    { href: site.github, label: "GitHub" },
    { href: site.linkedin, label: "LinkedIn" },
    { href: site.email ? `mailto:${site.email}` : "", label: "Email" },
  ].filter((c) => c.href);

  return (
    <footer className="mt-auto">
      <div className="grate" />
      <div className="plate border-x-0 border-b-0 shadow-none">
        <div className="mx-auto grid max-w-5xl grid-cols-3 divide-x divide-black/60 sm:grid-cols-[1fr_1fr_1fr_auto_1.6fr]">
          <Readout label="Projects" value={projects.length} />
          <Readout label="Tools" value={tools.length} />
          <Readout label="Year" value={1} />

          {/* the radio */}
          <div aria-hidden="true" className="hidden items-center gap-3 px-5 sm:flex">
            <div className="flex h-8 items-end gap-[3px]">
              {bars.map((delay, i) => (
                <span
                  key={i}
                  className="static-bar block h-full w-[3px] bg-rust-hi"
                  style={{ animationDelay: `${delay}s` }}
                />
              ))}
            </div>
            <span className="type text-xs leading-tight text-ash uppercase">
              Radio
              <br />
              <span className="text-rust-hi">static</span>
            </span>
          </div>

          <div className="col-span-3 flex flex-col items-center justify-center gap-2 border-t border-black/60 px-4 py-4 sm:col-span-1 sm:border-t-0">
            <ul className="type flex gap-4 text-sm">
              {contacts.map((c) => (
                <li key={c.label}>
                  <a href={c.href} className="flex items-center gap-1.5 text-bone hover:text-rust-hi">
                    <span aria-hidden="true" className="inline-block h-2 w-2 bg-rust" />
                    {c.label}
                  </a>
                </li>
              ))}
            </ul>
            <span className="text-xs text-ash">
              © <Year /> {site.fullName}
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
