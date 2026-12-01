import Link from "next/link";
import { site } from "@/lib/site";

const links = [
  { href: "/projects", label: "Projects" },
  { href: "/about", label: "About" },
];

// A bare menu across the top, like a pause screen. Hovering a link shows the menu cursor.
export default function Nav() {
  return (
    <header className="absolute inset-x-0 top-0 z-20">
      <nav className="mx-auto flex max-w-5xl items-center justify-between gap-3 px-5 py-5 sm:px-6">
        <Link
          href="/"
          className="font-title text-xl whitespace-nowrap text-bone hover:text-rust-hi sm:text-2xl"
        >
          {site.name}
        </Link>
        <ul className="type flex gap-3 text-xs text-bone uppercase sm:gap-7 sm:text-sm">
          {links.map((link) => (
            <li key={link.href}>
              <Link href={link.href} className="group flex items-center gap-1.5 hover:text-rust-hi">
                <span aria-hidden="true" className="hidden opacity-0 group-hover:opacity-100 sm:inline">
                  ▶
                </span>
                {link.label}
              </Link>
            </li>
          ))}
          <li>
            <a href={site.github} className="group flex items-center gap-1.5 hover:text-rust-hi">
              <span aria-hidden="true" className="hidden opacity-0 group-hover:opacity-100 sm:inline">
                ▶
              </span>
              GitHub
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
}
