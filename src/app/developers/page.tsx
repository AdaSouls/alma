import type { Metadata } from "next";
import type { ReactNode } from "react";
import { CodeBlock } from "@/components/CodeBlock";
import { ArticleSection, DocLayout, PageIntro, Prose } from "@/components/Doc";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { ButtonLink, Faq, type FaqItem, InlineLink, JsonLd, RefTable, StatusNote, faqJsonLd } from "@/components/ui";
import { ADASOULS_TEAMS_URL, GITHUB_URL, ISSUES_URL, SPEC_URL, VERIFIER_PACKAGE, VERIFIER_URL, editUrl, githubPath, npmUrl } from "@/lib/site";
import { type Versions, getVersions } from "@/lib/versions";

const TITLE = "Build with ALMA Protocol";
const LEAD = "Give an agent an identity, a spending delegation and receipts anyone can verify. Everything on this page runs locally.";

export const metadata: Metadata = {
  title: { absolute: "Build with ALMA Protocol · Spending authority, receipts and manifests" },
  description: "Give an AI agent an identity, a spending delegation and verifiable receipts with the open-source ALMA packages. Runs locally, no account.",
  alternates: { canonical: "/developers" },
};

const CONTENTS = [
  { id: "quickstart", label: "Quickstart" },
  { id: "connect", label: "Connect an existing agent" },
  { id: "verify-receipt", label: "Verify a receipt" },
  { id: "manifest", label: "Manifest" },
  { id: "packages", label: "Packages" },
  { id: "api-reference", label: "API reference" },
  { id: "going-further", label: "Going further" },
  { id: "contributing", label: "Contributing" },
  { id: "faq", label: "FAQ" },
];

const PROTOCOL_REPO = "https://github.com/AdaSouls/protocol";

// Every sample on this page was run as written against the packages published on npm.
const INSTALL = "npm install @adasouls/alma-core";

const IDENTITY = `import { createIdentity, createDelegation, createRelationship, recordEvidence } from "@adasouls/alma-core";

const org = createIdentity({ subjectType: "organization", displayName: "Acme Labs" });
const agent = createIdentity({ subjectType: "agent", displayName: "Treasury Agent", principal: org.id, controllers: [{ type: "wallet", value: "0x8F12…21C" }] });
const delegation = createDelegation({ issuer: org.id, subject: agent.id, scope: { capabilities: ["pay"], constraints: { maxTransaction: { USDC: "1000" } } }, expiresAt: "2027-01-01T00:00:00Z" });
createRelationship({ from: org.id, to: agent.id, type: "delegates", sourceRef: delegation.id });
recordEvidence({ subject: agent.id, role: "agent", source: { type: "economic-action", reference: "eco_123" }, outcome: "success" });
console.log(org.id); // alma:main:organization:…
console.log(agent.id); // alma:main:agent:… its permanent identifier`;

const RECEIPT = `import { LocalSigner, buildReceiptStatement, receiptDigest, toBaseUnits, signReceiptMint, signReceiptAttestation, createIssuerKeyset, verifyReceipt } from "@adasouls/alma-core";

const issuer = await LocalSigner.generate(); // a local test key; a production key belongs in a KMS
const statement = buildReceiptStatement({
  issuer: "demo-issuer",
  env: "testnet",
  action: "eco_123",
  payer: "alma:main:agent:buyer",
  payee: "alma:main:agent:vendor",
  capability: "pay",
  chain: "eip155:84532",
  asset: "eip155:84532/erc20:0x036cbd53842c5426634e7929541ec2318f3dcf7e",
  amount: toBaseUnits("12.5", 6),
  to: "0x000000000000000000000000000000000000dEaD",
  txHash: "0x" + "ab".repeat(32),
});
const digest = await receiptDigest(statement);
const mint = await signReceiptMint(issuer, { iss: "demo-issuer", receipt: "rcpt_1", digest, independent: true });
const delivery = await signReceiptAttestation(issuer, { iss: "demo-issuer", receipt: "rcpt_1", digest, kind: "delivery", decision: "confirmed", decidedBy: "member", decidedAt: new Date() });
const keyset = await createIssuerKeyset([{ iss: "demo-issuer", publicKey: Buffer.from(issuer.publicKey).toString("base64url") }]);
const result = await verifyReceipt({ id: "rcpt_1", statement, mint, delivery }, keyset);
console.log(result.ok); // true; change any field of the statement and it is false`;

const MANIFEST_YAML = `kind: Agent
version: alma/v1
metadata:
  name: treasury-agent
identity:
  type: agent
capabilities:
  - pay
authority:
  maxTransaction:
    USDC: "1000"
counterpartyPolicy:
  minCompletedTransactions: 20
  minReputationEvidence:
    disputeRate: 0.02
  requiredCredentials:
    - kyb_verified`;

const MANIFEST_COMPILE = `import { readFileSync } from "node:fs";
import { parseManifestYaml, compileManifest } from "@adasouls/alma-manifest";

const manifest = parseManifestYaml(readFileSync("alma.yaml", "utf8")); // throws AlmaValidationError on a bad manifest
const compiled = compileManifest(manifest);
console.log(compiled.delegation.scope); // { capabilities: [ 'pay' ] }
console.log(compiled.counterpartyPolicy.rules.minCompletedTransactions); // 20`;

// Run as published on npm, in an empty folder: it writes alma.yaml and .alma/, and prints the agent's ALMA id.
const CLI_CONNECT = `npx @adasouls/alma-cli connect --org alma:main:org:acme-labs \\
  --capabilities pay --max-tx USDC=100 --daily USDC=500 --approve-above USDC=50 -y`;

const FAQ: FaqItem[] = [
  { q: "Do I need an account?", a: "No." },
  { q: "Does the library make network calls?", a: "No. The core library works offline." },
  { q: "Where do spending limits live?", a: "In the delegation. Enforcement happens in the wallet, custodian or chain you connect." },
  { q: "Can I use ALMA with a wallet AdaSouls has no adapter for?", a: "Yes. The protocol is independent of custody and execution. You write the binding." },
];

function Sources({ npm, github, note }: { npm?: string; github: string; note: string }) {
  return (
    <>
      {npm && (
        <>
          <InlineLink href={npmUrl(npm)}>npm</InlineLink>
          {" · "}
        </>
      )}
      <InlineLink href={github}>GitHub</InlineLink>
      {` · ${note}`}
    </>
  );
}

/** The package table. Each version is the one npm lists as latest when the site is built. */
const packages = (v: Versions): ReactNode[][] => [
  [
    "@adasouls/alma-core",
    "Protocol identifiers, identities, delegation, credentials, relationships, evidence, receipts, signatures, reports, deliveries and log.",
    <Sources key="s" npm="@adasouls/alma-core" github={githubPath("packages/alma-core")} note={v.core} />,
  ],
  [
    "@adasouls/alma-credentials",
    "The interface a credential verifier implements. The verifier it ships is a stub with no cryptography: its “verified” is not a verification claim.",
    <Sources key="s" npm="@adasouls/alma-credentials" github={githubPath("packages/alma-credentials")} note={v.credentials} />,
  ],
  [
    "@adasouls/alma-manifest",
    "YAML schema, parser and compiler.",
    <Sources key="s" npm="@adasouls/alma-manifest" github={githubPath("packages/alma-manifest")} note={v.manifest} />,
  ],
  [
    "@adasouls/alma-cli",
    "The command line: gives a working agent an identity, declared limits and a signed history, in its own folder. Nothing leaves the machine.",
    <Sources key="s" npm="@adasouls/alma-cli" github={githubPath("packages/cli")} note={v.cli} />,
  ],
  [
    VERIFIER_PACKAGE,
    "ALMA Verifier. Command-line tool that checks an agent’s identity, authority, limits and custody, and reports what actually enforces them: a guard in the agent process, the custody service, or the chain.",
    <Sources key="s" npm={VERIFIER_PACKAGE} github={VERIFIER_URL} note={`${v.verifier}, separate repository`} />,
  ],
  [
    "@adasouls/protocol",
    "Solidity AlmaAnchorRegistry: optional on-chain anchors for ALMA identifiers. No deployment addresses are published yet.",
    <Sources key="s" npm="@adasouls/protocol" github={PROTOCOL_REPO} note={`${v.protocol}, separate repository`} />,
  ],
];

const Code = ({ children }: { children: ReactNode }) => <code className="break-words font-mono text-[0.92em]">{children}</code>;

export default async function DevelopersPage() {
  const versions = await getVersions();

  return (
    <>
      <JsonLd data={faqJsonLd(FAQ)} />
      <Header />
      <main>
        <PageIntro eyebrow="DEVELOPERS / START LOCALLY" title={TITLE} lead={LEAD} />
        <DocLayout contents={CONTENTS} edit={editUrl("src/app/developers/page.tsx")} updated="28 December 2026">
          <ArticleSection id="quickstart" eyebrow="QUICKSTART / #QUICKSTART" title="An agent with spending authority in a few lines">
            <Prose>Install the core library, then create an organization, an agent and a delegation that caps what the agent may spend.</Prose>
            <CodeBlock label="INSTALL / NPM" code={INSTALL} />
            <CodeBlock label="IDENTITY + AUTHORITY / TYPESCRIPT" code={IDENTITY} />
            <StatusNote label="Identifier segment">
              <Code>createIdentity</Code> writes the <Code>organization</Code> segment. Some examples in the repository write <Code>org</Code>: the parser accepts it as a short form of the same subject type, and keeps the
              identifier exactly as it was written. Keep names out of the local part: an identifier is permanent and public, so pass a random <Code>localId</Code> and put what the Subject is called in its display name.
            </StatusNote>
          </ArticleSection>

          <ArticleSection id="connect" title="Put limits on an agent you already run">
            <Prose>The command-line tool gives an existing agent an identity and spending limits without changing its code.</Prose>
            <CodeBlock label="CLI / NPX" code={CLI_CONNECT} />
          </ArticleSection>

          <ArticleSection id="verify-receipt" title="Verify a receipt">
            <Prose>Sign a receipt with a local test key and check it against a set of keys you trust. This is the same check a finance team or a counterparty would run.</Prose>
            <CodeBlock label="LOCAL TEST / TYPESCRIPT" code={RECEIPT} />
            <StatusNote label="Runtime + key handling">
              <Code>Buffer</Code> is Node-only: in a browser, encode the public key as unpadded base64url yourself, since alma-core does not export a helper for it yet. Use a production KMS, not this local test key. No
              production issuer keys or log names are published yet. <Code>independent: true</Code> is illustrative here: it is a flag the issuer signs, and <Code>verifyReceipt</Code> reports it without checking it.
            </StatusNote>
          </ArticleSection>

          <ArticleSection id="manifest" title="Put policy beside your agent">
            <Prose>A YAML file states who the agent acts for and what it may spend. Keep it in the agent’s repository and review changes like code.</Prose>
            <CodeBlock label="ALMA.YAML / AGENT MANIFEST" code={MANIFEST_YAML} />
            <CodeBlock label="PARSE + COMPILE / TYPESCRIPT" code={MANIFEST_COMPILE} />
            <p className="text-sm leading-relaxed text-ink-soft">
              The thresholds are one application’s choice, not protocol defaults. Compiling produces plain objects and makes no network calls: applying them is the caller’s job. The schema is in{" "}
              <InlineLink href={githubPath("packages/alma-manifest/src")}>packages/alma-manifest</InlineLink>.
            </p>
          </ArticleSection>

          <ArticleSection id="packages" title="Small packages, explicit responsibilities">
            <RefTable columns={["Package", "What it provides", "Source / version"]} rows={packages(versions)} />
          </ArticleSection>

          <ArticleSection id="api-reference" title="Reference, without false readiness">
            <StatusNote label="API reference · not generated yet">
              There is no generated API reference yet. Until there is, read the exported types in{" "}
              <InlineLink href={`${GITHUB_URL}/blob/develop/packages/alma-core/src/index.ts`}>alma-core’s source</InlineLink>, each package’s README, and the <InlineLink href={SPEC_URL}>draft spec</InlineLink>.
            </StatusNote>
          </ArticleSection>

          <ArticleSection id="going-further" title="From the protocol to enforcement">
            <Prose>
              The local library describes authority and verifies evidence. To have limits enforced across wallets and providers for a whole team, use the hosted AdaSouls layer. It is on a waitlist.
            </Prose>
            <p>
              <ButtonLink href={ADASOULS_TEAMS_URL}>AdaSouls for teams</ButtonLink>
            </p>
            <p className="text-sm leading-relaxed text-ink-soft">
              @adasouls/sdk {versions.sdk} and @adasouls/mcp {versions.mcp} are on npm. The hosted API is not open yet.
            </p>
          </ArticleSection>

          <ArticleSection id="contributing" title="Contribute to the protocol">
            <Prose>
              Open <InlineLink href={ISSUES_URL}>issues</InlineLink>, propose spec changes and include changesets for versioned releases. The code is MIT licensed. Discuss interoperability and evidence semantics in the open.
            </Prose>
            <StatusNote label="Security reporting · pending">
              The repository has no SECURITY.md and no private reporting route yet. Do not publish sensitive security details in a public issue.
            </StatusNote>
          </ArticleSection>

          <ArticleSection id="faq" title="FAQ">
            <Faq items={FAQ} />
          </ArticleSection>
        </DocLayout>
      </main>
      <Footer />
    </>
  );
}
