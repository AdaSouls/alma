import Link from "next/link";
import { Fragment, type ReactNode } from "react";
import { ADASOULS_URL } from "@/lib/site";

const isExternal = (href: string) => href.startsWith("http");

/** A link that leaves the site opens in a new tab; one that stays uses the router. */
export function SmartLink({ href, className, children }: { href: string; className?: string; children: ReactNode }) {
  return isExternal(href) ? (
    <a href={href} target="_blank" rel="noreferrer" className={className}>
      {children}
    </a>
  ) : (
    <Link href={href} className={className}>
      {children}
    </Link>
  );
}

/** The company name, linked to its site wherever running text mentions it. It takes the colour of the text around it. */
export function AdaSouls() {
  return (
    <a href={ADASOULS_URL} target="_blank" rel="noreferrer" className="underline decoration-current/30 underline-offset-[0.2em] hover:decoration-current">
      AdaSouls
    </a>
  );
}

/** A piece of text with every "AdaSouls" in it linked. */
export function Linked({ text }: { text: string }) {
  return text.split("AdaSouls").map((part, i) => (
    <Fragment key={i}>
      {i > 0 && <AdaSouls />}
      {part}
    </Fragment>
  ));
}

/** The width every band of a page is held to. */
export const CONTAINER = "mx-auto w-full max-w-[75rem] px-5 sm:px-8 lg:px-12";

const BUTTON_LOOKS = {
  primary: "bg-purple text-white hover:bg-purple-dark",
  secondary: "border border-line bg-white text-ink hover:bg-note",
  light: "bg-white text-[#432073] hover:bg-lavender",
};

/**
 * The arrow that follows a link's label: to the right for a page of this
 * site, up and out for one that leaves it. Drawn in the text's colour.
 */
export function ArrowIcon({ external, className = "size-4" }: { external?: boolean; className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className={`shrink-0 ${className}`}>
      {external ? <path d="M4.5 11.5 11.5 4.5M5.5 4.5h6v6" /> : <path d="M2.75 8h10.5M9 3.75 13.25 8 9 12.25" />}
    </svg>
  );
}

/** The tick that closes a chain of steps. */
export function CheckIcon({ className = "size-4" }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className={`shrink-0 ${className}`}>
      <path d="M3 8.5 6.5 12 13 4.5" />
    </svg>
  );
}

const INLINE_ICON = "inline size-[0.95em] align-[-0.1em]";

/** Text written with " → " between its parts, drawn with the arrow icon instead. */
export function Arrows({ text }: { text: string }) {
  return text.split(" → ").map((part, i) => (
    <Fragment key={i}>
      {i > 0 && <ArrowIcon className={`mx-1 ${INLINE_ICON}`} />}
      {part}
    </Fragment>
  ));
}

/** A link inside running text. One that leaves the site carries the outward arrow. */
export function InlineLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <SmartLink href={href} className="font-bold text-violet hover:underline">
      {children}
      {isExternal(href) && <ArrowIcon external className={`ml-0.5 ${INLINE_ICON}`} />}
    </SmartLink>
  );
}

/** The site's buttons: the purple one for the main action, the white one beside it, and `light` for the dark band. Each ends in its arrow. */
export function ButtonLink({ href, variant = "primary", children }: { href: string; variant?: keyof typeof BUTTON_LOOKS; children: ReactNode }) {
  return (
    <SmartLink href={href} className={`inline-flex min-h-11 items-center justify-center gap-2 whitespace-nowrap rounded-lg px-4 py-2.5 text-sm font-extrabold transition-colors ${BUTTON_LOOKS[variant]}`}>
      {children}
      <ArrowIcon external={isExternal(href)} />
    </SmartLink>
  );
}

/** The small mono line above a heading: "01 / THE MISSING LINK". */
export function Eyebrow({ children, tone = "purple", pill }: { children: ReactNode; tone?: "purple" | "onDark"; pill?: boolean }) {
  const text = `font-mono text-xs font-semibold uppercase leading-normal tracking-[.14em] ${tone === "onDark" ? "text-plum-eyebrow" : "text-eyebrow"}`;
  if (!pill) return <p className={text}>{children}</p>;
  return (
    <p className={`inline-flex items-center gap-2 rounded-full border border-line bg-white px-3 py-2 ${text}`}>
      <span aria-hidden className="size-2 shrink-0 rounded-full bg-purple" />
      {children}
    </p>
  );
}

/** A text link in the accent colour, followed by its arrow. */
export function ArrowLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <SmartLink href={href} className="inline-flex min-h-11 items-center gap-2 text-sm font-extrabold text-violet hover:underline">
      {children}
      <ArrowIcon external={isExternal(href)} />
    </SmartLink>
  );
}

/** One full-width band of a page. `tint` alternates the background, as the design does; `dark` is the closing band. */
export function Section({ tint, dark, id, children, className = "" }: { tint?: boolean; dark?: boolean; id?: string; children: ReactNode; className?: string }) {
  return (
    <section id={id} className={dark ? "bg-plum text-white" : `border-t border-line ${tint ? "bg-tint" : "bg-paper"}`}>
      <div className={`${CONTAINER} ${dark ? "py-12 sm:py-16" : "py-14 sm:py-20"} ${className}`}>{children}</div>
    </section>
  );
}

/** A white card: an eyebrow, a title, and whatever follows. */
export function Card({ eyebrow, title, children, className = "" }: { eyebrow?: string; title: ReactNode; children?: ReactNode; className?: string }) {
  return (
    <div className={`flex flex-col gap-2 rounded-card border border-line bg-white p-5 ${className}`}>
      {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
      <h3 className="text-lg text-ink">{title}</h3>
      {children && <div className="text-sm leading-relaxed text-ink-soft">{children}</div>}
    </div>
  );
}

/**
 * A note set apart from the text: something not settled yet, a limit, a
 * caveat. The label is short and says what kind of note it is.
 */
export function StatusNote({ label, children }: { label: string; children: ReactNode }) {
  return (
    <aside className="flex flex-col gap-1.5 rounded-xl border border-line bg-note px-5 py-4">
      <Eyebrow>{label}</Eyebrow>
      <div className="text-sm leading-relaxed text-ink">{children}</div>
    </aside>
  );
}

/** A reference table: a tinted heading row, then records on alternating backgrounds. Stacks on a phone. */
export function RefTable({ columns, rows }: { columns: string[]; rows: ReactNode[][] }) {
  return (
    <div role="table" className="overflow-hidden rounded-card border border-line bg-white">
      <div role="row" className="hidden gap-5 border-b border-line bg-surface px-5 py-3.5 font-mono text-xs font-semibold uppercase leading-[1.4] tracking-[.14em] text-eyebrow md:flex">
        {columns.map((c) => (
          <p role="columnheader" key={c} className="min-w-0 flex-1">
            {c}
          </p>
        ))}
      </div>
      {rows.map((row, i) => (
        <div role="row" key={i} className={`flex flex-col gap-1 border-line-soft px-5 py-4 text-sm leading-relaxed md:flex-row md:gap-5 ${i > 0 ? "border-t" : ""}`}>
          {row.map((cell, j) => (
            <div role="cell" key={j} className={`min-w-0 flex-1 break-words ${j === 0 ? "font-bold text-ink" : "text-ink-soft"}`}>
              {cell}
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}

export interface FaqItem {
  q: string;
  a: string;
}

/** Questions and their answers, all open: nothing to click, and a crawler reads what a visitor reads. */
export function Faq({ items }: { items: FaqItem[] }) {
  return (
    <dl className="w-full overflow-hidden rounded-card border border-line bg-white">
      {items.map((item, i) => (
        <div key={item.q} className={`px-5 py-5 ${i > 0 ? "border-t border-line-soft" : ""}`}>
          <dt className="text-lg font-extrabold leading-snug tracking-tight text-ink">
            <Linked text={item.q} />
          </dt>
          <dd className="mt-1.5 max-w-[760px] text-base leading-relaxed text-ink-soft">
            <Linked text={item.a} />
          </dd>
        </div>
      ))}
    </dl>
  );
}

/** The same questions as schema.org structured data. */
export const faqJsonLd = (items: FaqItem[]) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: items.map((item) => ({ "@type": "Question", name: item.q, acceptedAnswer: { "@type": "Answer", text: item.a } })),
});

/** Structured data for search engines. "<" is escaped so the JSON can't close the script element. */
export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}
