import type { ReactNode } from "react";

/**
 * Pieces the Protocol text needs and the design's Protocol frame doesn't
 * draw, because its copy is a stand-in with flatter sections. Each one
 * borrows the nearest treatment the design does have.
 */

/** A numbered subsection inside an article section: "3.1 — Subjects". */
export function SubHeading({ children }: { children: ReactNode }) {
  return <h3 className="mt-3 text-xl text-ink">{children}</h3>;
}

/** A term of the protocol named inside running text. */
export function Mono({ children }: { children: ReactNode }) {
  return <code className="rounded bg-lavender px-1.5 py-0.5 font-mono text-[0.88em] font-semibold text-[#5b34ad]">{children}</code>;
}

/** A sentence the text sets apart from the paragraphs around it. */
export function Standout({ children }: { children: ReactNode }) {
  return <p className="text-xl font-extrabold leading-snug tracking-tight text-ink lg:text-2xl">{children}</p>;
}

/** A quotation, drawn as the design's note without a label. */
export function PullQuote({ children }: { children: ReactNode }) {
  return <blockquote className="rounded-card border border-line bg-note p-5 text-lg font-bold leading-snug tracking-tight text-ink">{children}</blockquote>;
}

/** Terms and what they mean, drawn as the records of the reference table. Stacks on a phone. */
export function Definitions({ items }: { items: { term: string; meaning: string }[] }) {
  return (
    <dl className="overflow-hidden rounded-card border border-line bg-white">
      {items.map((item, i) => (
        <div key={item.term} className={`flex flex-col gap-1 border-line-soft px-5 py-4 text-sm leading-relaxed md:flex-row md:gap-5 ${i > 0 ? "border-t" : ""}`}>
          <dt className="font-bold text-ink md:w-64 md:shrink-0">{item.term}</dt>
          <dd className="min-w-0 flex-1 text-ink-soft">{item.meaning}</dd>
        </div>
      ))}
    </dl>
  );
}

/** A list in the article's body text. */
export function DocList({ ordered, children }: { ordered?: boolean; children: ReactNode }) {
  const List = ordered ? "ol" : "ul";
  return <List className={`flex flex-col gap-2 pl-5 text-base leading-relaxed text-ink-soft marker:text-purple ${ordered ? "list-decimal" : "list-disc"}`}>{children}</List>;
}
