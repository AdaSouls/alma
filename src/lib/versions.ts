import { cache } from "react";
import { LOCAL_VERSIONS, SPEC } from "./site";

/**
 * Package versions, read from npm when the site is built: the pages are
 * static, so each request below runs once per build. If npm cannot be
 * reached the build still passes, with the version each entry names here:
 * the package in this repository, or the last value checked by hand.
 */
const PACKAGES = {
  core: { name: "@adasouls/alma-core", fallback: LOCAL_VERSIONS.core },
  credentials: { name: "@adasouls/alma-credentials", fallback: LOCAL_VERSIONS.credentials },
  manifest: { name: "@adasouls/alma-manifest", fallback: LOCAL_VERSIONS.manifest },
  cli: { name: "@adasouls/alma-cli", fallback: LOCAL_VERSIONS.cli },
  // Published from other repositories. Fallbacks as of 28 December 2026.
  verifier: { name: "@adasouls/alma-verifier", fallback: "0.4.1" },
  protocol: { name: "@adasouls/protocol", fallback: "0.1.0" },
  sdk: { name: "@adasouls/sdk", fallback: "0.10.0" },
  mcp: { name: "@adasouls/mcp", fallback: "0.6.0" },
} as const;

export type Versions = Record<keyof typeof PACKAGES, string>;

async function latest(name: string, fallback: string): Promise<string> {
  try {
    const res = await fetch(`https://registry.npmjs.org/${name}/latest`, { signal: AbortSignal.timeout(8000) });
    if (!res.ok) return fallback;
    const version = ((await res.json()) as { version?: unknown }).version;
    return typeof version === "string" ? version : fallback;
  } catch {
    return fallback;
  }
}

export const getVersions = cache(async (): Promise<Versions> => {
  const keys = Object.keys(PACKAGES) as (keyof typeof PACKAGES)[];
  const found = await Promise.all(keys.map((key) => latest(PACKAGES[key].name, PACKAGES[key].fallback)));
  return Object.fromEntries(keys.map((key, i) => [key, found[i]])) as Versions;
});

/** The one-line status under a page's introduction. */
export async function statusLine(): Promise<string> {
  const { core } = await getVersions();
  return `Draft spec ${SPEC} · alma-core ${core} · MIT`;
}
