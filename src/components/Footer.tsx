import Link from "next/link";
import { ADASOULS_URL, CHANGELOG_URL, DISAMBIGUATION, GITHUB_URL, ISSUES_URL, SPEC_URL, npmUrl } from "@/lib/site";
import { ArrowIcon, CONTAINER } from "./ui";

type FooterLink = { label: string; href: string };
const external = (href: string) => href.startsWith("http");

/** Only what exists is linked: a page that isn't built yet has no entry here. */
const COLUMNS: { title: string; links: FooterLink[] }[] = [
  {
    title: "Protocol",
    links: [
      { label: "Overview", href: "/protocol" },
      { label: "Reputation", href: "/reputation" },
      { label: "Spec on GitHub", href: SPEC_URL },
    ],
  },
  {
    title: "Build",
    links: [
      { label: "Developers", href: "/developers" },
      { label: "GitHub", href: GITHUB_URL },
      { label: "npm", href: npmUrl("@adasouls/alma-core") },
    ],
  },
  {
    title: "Project",
    links: [
      { label: "Changelog on GitHub", href: CHANGELOG_URL },
      { label: "Issues", href: ISSUES_URL },
    ],
  },
  {
    title: "AdaSouls",
    links: [
      { label: "adasouls.io", href: ADASOULS_URL },
      { label: "Developers", href: `${ADASOULS_URL}/developers` },
    ],
  },
];

export function Footer() {
  return (
    <footer className="border-t border-line bg-white">
      <div className={`${CONTAINER} flex flex-col gap-10 py-12`}>
        <div className="flex flex-col gap-10 text-ink-soft lg:flex-row lg:gap-16">
          <div className="lg:w-[300px] lg:shrink-0">
            <p className="text-3xl font-extrabold leading-tight tracking-[-.055em] text-ink">ALMA</p>
            <p className="mt-3 text-sm leading-relaxed">Identity is persistent. Authority is delegated. Reputation is earned. Trust is contextual.</p>
          </div>
          <div className="grid flex-1 grid-cols-2 gap-6 text-sm sm:grid-cols-4">
            {COLUMNS.map((column) => (
              <div key={column.title}>
                <p className="mb-1 font-mono text-xs font-semibold uppercase leading-[2.3] tracking-[.14em] text-eyebrow">{column.title}</p>
                <ul>
                  {column.links.map((link) => (
                    <li key={link.label} className="font-semibold leading-[2.3]">
                      {external(link.href) ? (
                        <a href={link.href} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 hover:text-purple-dark">
                          {link.label}
                          <ArrowIcon external className="size-3.5" />
                        </a>
                      ) : (
                        <Link href={link.href} className="hover:text-purple-dark">
                          {link.label}
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <div className="h-px w-full bg-line" />
        <p className="text-sm leading-relaxed text-ink-soft">ALMA Protocol is an open protocol by AdaSouls. MIT licensed.
          <br />
          {DISAMBIGUATION}
        </p>
      </div>
    </footer>
  );
}
