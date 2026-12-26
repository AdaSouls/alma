import { CopyButton } from "./CopyButton";
import { Eyebrow } from "./ui";

/**
 * A white panel with code in it: a mono label in its heading bar ("INSTALL /
 * NPM"), a copy button on the right. Long lines scroll sideways instead
 * of wrapping, so what is copied is what is shown.
 */
export function CodeBlock({ label, code, wrap }: { label: string; code: string; wrap?: boolean }) {
  return (
    <div className="min-w-0 overflow-hidden rounded-card border border-line bg-white shadow-panel">
      <div className="flex min-h-12 items-center justify-between gap-3 border-b border-line bg-surface py-1 pl-4 pr-2 sm:pl-5">
        <Eyebrow>{label}</Eyebrow>
        <CopyButton text={code} className="inline-flex min-h-9 shrink-0 items-center rounded-lg px-2.5 text-xs font-bold text-violet hover:bg-lavender" />
      </div>
      <pre className={`p-4 font-mono text-sm leading-relaxed text-code sm:p-5 ${wrap ? "whitespace-pre-wrap break-words" : "overflow-x-auto"}`}>
        <code>{code}</code>
      </pre>
    </div>
  );
}
