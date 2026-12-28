import cli from "../../packages/cli/package.json";
import core from "../../packages/alma-core/package.json";
import credentials from "../../packages/alma-credentials/package.json";
import manifest from "../../packages/alma-manifest/package.json";

/**
 * Facts the pages repeat. Versions are read from the packages in this
 * repository, so the site can't claim one that isn't the code next to it.
 */
export const SITE_URL = "https://alma.adasouls.io";
export const GITHUB_URL = "https://github.com/AdaSouls/alma";
export const SPEC = "alma/v1";

/** The qualified name: other products are called Alma, so titles and metadata never use the bare word. */
export const SITE_NAME = "ALMA Protocol by AdaSouls";
export const SITE_TITLE = `${SITE_NAME} · Portable spending authority for AI agents`;
export const SITE_DESCRIPTION =
  "ALMA Protocol by AdaSouls is an open, MIT-licensed standard for what an AI agent may spend, on whose behalf, and the signed proof of what it did. Works with any wallet or payment provider.";
export const DISAMBIGUATION = "ALMA Protocol is developed by AdaSouls. It is not related to the Alma desktop agent client or to the ALMA agent-memory libraries.";

/** The versions of the packages in this repository: what the site falls back to when npm can't be reached. See versions.ts. */
export const LOCAL_VERSIONS = {
  core: core.version,
  credentials: credentials.version,
  manifest: manifest.version,
  cli: cli.version,
};

export const SPEC_URL = `${GITHUB_URL}/tree/develop/spec/alma-v1`;
export const CHANGELOG_URL = `${GITHUB_URL}/blob/develop/packages/alma-core/CHANGELOG.md`;
export const ISSUES_URL = `${GITHUB_URL}/issues`;

/** ALMA Verifier: the tool and its repository carry the same name. */
export const VERIFIER_PACKAGE = "@adasouls/alma-verifier";
export const VERIFIER_URL = "https://github.com/AdaSouls/alma-verifier";

/** AdaSouls, the hosted layer built on the protocol. */
export const ADASOULS_URL = "https://www.adasouls.io";
export const ADASOULS_SERVICES_URL = `${ADASOULS_URL}/services`;
/** Where "AdaSouls for teams" leads. */
export const ADASOULS_TEAMS_URL = ADASOULS_URL;

export const npmUrl = (name: string) => `https://www.npmjs.com/package/${name}`;
export const githubPath = (path: string) => `${GITHUB_URL}/tree/develop/${path}`;
export const editUrl = (path: string) => `${GITHUB_URL}/edit/develop/${path}`;

/** The pages that exist. Navigation, the footer and the sitemap list only these. */
export const PAGES = [
  { href: "/protocol", label: "Protocol" },
  { href: "/reputation", label: "Reputation" },
  { href: "/developers", label: "Developers" },
] as const;
