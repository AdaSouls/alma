import type { ReactNode } from "react";
import { STATUS_LINE } from "@/lib/site";
import { CONTAINER, Eyebrow } from "./ui";

/** The top of a documentation page: where you are, the title, a lead paragraph, the status line. */
export function PageIntro({ eyebrow, title, lead, status = STATUS_LINE }: { eyebrow: string; title: string; lead: ReactNode; status?: string }) {
  return (
    <div className="relative isolate overflow-hidden border-b border-line hero-wash">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 dot-grid" />
      <div className={`${CONTAINER} flex flex-col items-start gap-5 py-12 sm:py-16`}>
        <Eyebrow pill>{eyebrow}</Eyebrow>
        <h1 className="max-w-[900px] text-[40px] tracking-[-.07em] text-ink lg:text-[64px]">{title}</h1>
        <div className="flex max-w-[760px] flex-col gap-4 leading-relaxed text-ink-soft">
          <p className="text-base sm:text-lg">{lead}</p>
          <p className="font-mono text-xs font-semibold">{status}</p>
        </div>
      </div>
    </div>
  );
}

export interface DocEntry {
  id: string;
  label: string;
}

/**
 * A documentation page's body: the list of its sections on the left,
 * which stays in view while the article scrolls, and the article on the
 * right. `edit` is the file this page is written in, on GitHub.
 */
export function DocLayout({ contents, edit, updated, children }: { contents: DocEntry[]; edit: string; updated: string; children: ReactNode }) {
  return (
    <div className={`${CONTAINER} flex flex-col gap-10 py-12 lg:flex-row lg:gap-14`}>
      <nav aria-label="On this page" className="flex flex-col gap-4 self-start lg:sticky lg:top-[108px] lg:w-[216px] lg:shrink-0">
        <Eyebrow>ON THIS PAGE</Eyebrow>
        <ul className="text-sm font-semibold text-ink-soft">
          {contents.map((entry) => (
            <li key={entry.id} className="leading-[2.3]">
              <a href={`#${entry.id}`} className="hover:text-purple-dark">
                {entry.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="h-px w-full bg-line" />
        <a href={edit} target="_blank" rel="noreferrer" className="text-sm font-extrabold leading-normal text-violet hover:underline">
          Edit on GitHub ↗
        </a>
        <p className="text-xs leading-relaxed text-ink-soft">Draft · {updated}. The repository is the source of truth.</p>
      </nav>
      <article className="flex min-w-0 flex-1 flex-col gap-14">{children}</article>
    </div>
  );
}

/** One section of an article. `eyebrow` is optional, as in the design: only some sections carry one. */
export function ArticleSection({ id, eyebrow, title, children }: { id: string; eyebrow?: string; title: string; children: ReactNode }) {
  return (
    <section id={id} className="flex flex-col gap-4">
      {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
      <h2 className="text-[28px] leading-[1.1] tracking-[-.05em] text-ink lg:text-4xl">{title}</h2>
      {children}
    </section>
  );
}

/** Body text of an article. */
export function Prose({ children }: { children: ReactNode }) {
  return <p className="text-base leading-relaxed text-ink-soft">{children}</p>;
}
