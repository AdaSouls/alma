"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { GITHUB_URL, PAGES } from "@/lib/site";
import { ArrowIcon, ButtonLink, CONTAINER } from "./ui";

function Brand() {
  return (
    <span className="flex min-h-11 items-center gap-3">
      <Link href="/" aria-hidden tabIndex={-1}>
        <Image src="/brand/alma-mark.svg" alt="" width={40} height={40} priority />
      </Link>
      <span className="flex flex-col">
        <Link href="/" className="text-xl font-extrabold leading-tight tracking-[-.055em] text-ink" aria-label="ALMA, home">
          ALMA
        </Link>
        <a href="https://www.adasouls.io" target="_blank" rel="noreferrer" className="text-sm font-semibold leading-tight text-ink-soft hover:text-purple-dark">
          by AdaSouls
        </a>
      </span>
    </span>
  );
}

/** The bar itself. The status line comes from Header, which reads it on the server. */
export function HeaderBar({ status }: { status: string }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  // The drawer covers the page: close it on Escape, and keep the page behind it from scrolling.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-30 border-b border-line bg-white">
      <div className={`${CONTAINER} flex h-[76px] items-center justify-between gap-5`}>
        <Brand />

        <nav aria-label="Primary" className="hidden items-center gap-8 lg:flex">
          {PAGES.map((p) => (
            <Link key={p.href} href={p.href} aria-current={pathname === p.href ? "page" : undefined} className="inline-flex min-h-11 items-center text-sm font-bold text-ink-soft hover:text-purple-dark aria-[current=page]:text-purple-dark">
              {p.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          <ButtonLink href={GITHUB_URL} variant="secondary">
            GitHub
          </ButtonLink>
          <ButtonLink href="/developers">Get started</ButtonLink>
        </div>

        <button type="button" className="grid size-11 place-items-center rounded-lg hover:bg-lavender lg:hidden" aria-label={open ? "Close navigation" : "Open navigation"} aria-expanded={open} aria-controls="mobile-navigation" onClick={() => setOpen(!open)}>
          <Image src="/icon-menu.svg" alt="" width={24} height={24} />
        </button>
      </div>

      {open && (
        <div id="mobile-navigation" className="fixed inset-x-0 top-[76px] bottom-0 z-30 flex flex-col items-start gap-6 overflow-y-auto bg-paper px-5 py-6 sm:px-8 lg:hidden">
          <button type="button" onClick={() => setOpen(false)} className="font-mono text-xs font-semibold uppercase leading-normal tracking-[.14em] text-eyebrow">
            NAVIGATION · CLOSE ×
          </button>
          <nav aria-label="Primary" className="flex flex-col items-start gap-5">
            {PAGES.map((p) => (
              <Link key={p.href} href={p.href} onClick={() => setOpen(false)} aria-current={pathname === p.href ? "page" : undefined} className="text-[28px] font-extrabold tracking-[-.055em] text-ink aria-[current=page]:text-purple">
                {p.label}
              </Link>
            ))}
            <a href={GITHUB_URL} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-[28px] font-extrabold tracking-[-.055em] text-ink">
              GitHub
              <ArrowIcon external className="size-6" />
            </a>
          </nav>
          <Link href="/developers" onClick={() => setOpen(false)} className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-purple px-4 py-2.5 text-sm font-extrabold text-white hover:bg-purple-dark">
            Get started
            <ArrowIcon />
          </Link>
          <p className="font-mono text-xs font-semibold leading-relaxed text-ink-soft">{status}</p>
        </div>
      )}
    </header>
  );
}
