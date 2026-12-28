import Image from "next/image";
import { CodeBlock } from "@/components/CodeBlock";
import { CopyButton } from "@/components/CopyButton";
import { Footer } from "@/components/Footer";
import { AdaSouls, ArrowIcon, ArrowLink, Arrows, ButtonLink, CONTAINER, Card, CheckIcon, Eyebrow, Faq, type FaqItem, InlineLink, JsonLd, Section, faqJsonLd } from "@/components/ui";
import { ADASOULS_SERVICES_URL, ADASOULS_TEAMS_URL, CHANGELOG_URL, GITHUB_URL, ISSUES_URL, SITE_DESCRIPTION, SITE_NAME, SITE_URL, SPEC, SPEC_URL, VERIFIER_PACKAGE, VERIFIER_URL, npmUrl } from "@/lib/site";
import { getVersions, statusLine } from "@/lib/versions";

const INSTALL = "npm install @adasouls/alma-core";

// Ordered from spending authority outwards: what the agent may do comes first.
const QUESTIONS = [
  { part: "Delegation", question: "What may you do?", answer: "A delegation: scoped, expiring and instantly revocable authority. For example, pay up to 1,000 USDC per transaction until the end of the quarter." },
  { part: "Principal", question: "Who do you represent?", answer: "The principal: the person or organization that holds the authority and granted it." },
  { part: "Identity", question: "Who are you?", answer: "A stable identifier that stays the same when the model, host, wallet or chain changes." },
  { part: "Credentials", question: "What can you prove?", answer: "Credentials: verifiable claims about the agent or its principal." },
  { part: "Evidence", question: "What have you done?", answer: "Signed receipts and confirmations, kept as append-only evidence." },
];

const CHAIN = [
  { step: "Agent", detail: "Persistent identity" },
  { step: "Payment", detail: "Settled transaction" },
  { step: "Receipt + confirmations", detail: "Signed evidence" },
  { step: "Log", detail: "Append-only history" },
  { step: "Your policy", detail: "Contextual decision" },
];

const EVIDENCE_LINKS = ["Settlement → signed receipt", "Each side confirms what it knows", "Evidence enters an append-only log"];

const POLICY = `counterpartyPolicy:
  minCompletedTransactions: 20
  minReputationEvidence:
    disputeRate: 0.02
  requiredCredentials:
    - kyb_verified`;

// Run against @adasouls/alma-core as it is in this repository. The id it prints is not written out: its local part is random.
const CREATE_IDENTITY = `import { createIdentity, createDelegation, createRelationship, recordEvidence } from "@adasouls/alma-core";

const org = createIdentity({ subjectType: "organization", displayName: "Acme Labs" });
const agent = createIdentity({ subjectType: "agent", displayName: "Treasury Agent", principal: org.id, controllers: [{ type: "wallet", value: "0x8F12…21C" }] });
const delegation = createDelegation({ issuer: org.id, subject: agent.id, scope: { capabilities: ["pay"], constraints: { maxTransaction: { USDC: "1000" } } }, expiresAt: "2027-01-01T00:00:00Z" });
createRelationship({ from: org.id, to: agent.id, type: "delegates", sourceRef: delegation.id });
recordEvidence({ subject: agent.id, role: "agent", source: { type: "economic-action", reference: "eco_123" }, outcome: "success" });
console.log(agent.id); // alma:main:agent:… the agent's permanent identifier`;

const FAQ: FaqItem[] = [
  {
    q: "What is ALMA Protocol?",
    a: "ALMA Protocol by AdaSouls is an open standard that describes an AI agent as an economic actor: who it acts for, what it may spend and the signed evidence of what it did.",
  },
  {
    q: "Does ALMA enforce spending limits?",
    a: "No. ALMA states the authority in a portable form. The wallet, custodian or chain enforces it, and ALMA Verifier reports which of them does.",
  },
  { q: "Do I need AdaSouls to use ALMA?", a: "No. The packages are MIT licensed and run locally." },
  {
    q: "How does ALMA relate to AP2 and ERC-8004?",
    a: "AP2 records the authorization of a single payment. ERC-8004 provides on-chain registries for agents. ALMA defines the lasting actor and its authority. It accepts an ERC-8004 entry as one type of credential or external record; automatic ingestion of ERC-8004 evidence is proposed, not shipped.",
  },
  { q: "Is ALMA production-ready?", a: "The specification is a draft and the packages are a developer preview." },
  {
    q: "Is this related to other products called Alma?",
    a: "No. ALMA Protocol is developed by AdaSouls. It is not related to the Alma desktop agent client or to the ALMA agent-memory libraries.",
  },
];

const JSON_LD = {
  "@context": "https://schema.org",
  "@type": "SoftwareSourceCode",
  name: SITE_NAME,
  description: SITE_DESCRIPTION,
  url: SITE_URL,
  codeRepository: GITHUB_URL,
  programmingLanguage: "TypeScript",
  license: "https://opensource.org/licenses/MIT",
  author: { "@type": "Organization", name: "AdaSouls", url: "https://www.adasouls.io" },
};

const H2 = "text-[clamp(2rem,4vw,3.5rem)] text-ink";
const BODY = "max-w-[690px] text-base leading-relaxed text-ink-soft sm:text-lg";

export default async function HomePage() {
  const [versions, status] = await Promise.all([getVersions(), statusLine()]);

  return (
    <>
      <JsonLd data={JSON_LD} />
      <JsonLd data={faqJsonLd(FAQ)} />
      <main>
        <section className="relative isolate overflow-hidden border-b border-line hero-wash">
          <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 dot-grid" />
          <div className={`${CONTAINER} grid items-center gap-9 py-12 sm:py-16 lg:grid-cols-[1.08fr_1fr] lg:gap-10`}>
            <div className="flex min-w-0 flex-col items-start gap-5">
              <Eyebrow pill>
                <span>
                  ALMA Protocol by <AdaSouls /> · Open source · MIT
                </span>
              </Eyebrow>
              <h1 className="max-w-[620px] text-[clamp(2.65rem,5.45vw,5.15rem)] leading-[.99] tracking-[-.075em] text-ink">
                Portable spending authority <span className="text-purple">for AI agents</span>
              </h1>
              <p className="max-w-[520px] text-base leading-relaxed text-ink-soft sm:text-lg">
                One open format for who an agent acts for, what it may spend and the signed proof of what it did. Readable by any wallet, payment provider or counterparty.
              </p>
              <div className="flex flex-wrap gap-2.5">
                <ButtonLink href="/developers">Get started</ButtonLink>
                <ButtonLink href="/protocol" variant="secondary">
                  Read the protocol
                </ButtonLink>
              </div>
              <div className="flex w-fit max-w-full items-center gap-2 rounded-xl border border-line bg-white pl-4">
                <code className="min-w-0 py-1 font-mono text-sm text-[#3e2b57] [overflow-wrap:anywhere]">{INSTALL}</code>
                <CopyButton text={INSTALL} icon className="grid size-11 shrink-0 place-items-center rounded-lg text-violet hover:bg-lavender" />
              </div>
            </div>

            {/* An illustration of the model, and labelled as one: nothing here is being verified. */}
            <div className="mx-auto w-full max-w-[460px] lg:mr-0">
              <div className="overflow-hidden rounded-card border border-line-strong bg-white shadow-panel">
                <div className="flex min-h-12 items-center justify-between gap-2 border-b border-line-soft bg-surface px-4 sm:px-5">
                  <span className="flex items-center gap-2">
                    <Image src="/icon-status.svg" alt="" width={8} height={8} />
                    <Eyebrow>ACTOR / EVIDENCE / POLICY</Eyebrow>
                  </span>
                </div>
                <div className="p-4 sm:p-5">
                  <p className="text-2xl font-extrabold leading-tight tracking-[-.045em] text-ink">
                    One actor.
                    <br />A verifiable history.
                  </p>
                  <div className="mt-4 rounded-xl border border-line bg-note p-3.5">
                    <p className="font-mono text-sm text-violet [overflow-wrap:anywhere]">alma:main:agent:7h2k9d4m1x</p>
                    <p className="mt-1 text-sm text-ink-soft">Represents Acme Labs · delegated to pay</p>
                  </div>
                  <ol className="mt-3 divide-y divide-line-soft">
                    {EVIDENCE_LINKS.map((text, i) => (
                      <li key={text} className="flex items-center gap-3 py-2.5 text-sm font-bold text-ink">
                        <span className="grid size-8 shrink-0 place-items-center rounded-md bg-lavender font-mono text-xs font-semibold text-purple">{String(i + 1).padStart(2, "0")}</span>
                        <span>
                          <Arrows text={text} />
                        </span>
                      </li>
                    ))}
                  </ol>
                  <div className="mt-2 rounded-xl border border-line bg-surface px-3.5 py-3">
                    <Eyebrow>VERIFIED EVIDENCE + YOUR POLICY</Eyebrow>
                    <p className="mt-1 text-sm font-extrabold text-ink">Allow · Deny · Require proof · Require approval</p>
                  </div>
                </div>
              </div>
              <p className="mt-3 text-center text-sm text-ink-soft">Protocol model · illustrative, not a live verification</p>
            </div>
          </div>
        </section>
        <div className="bg-white">
          <p className={`${CONTAINER} py-4 font-mono text-xs font-semibold leading-relaxed text-ink-soft`}>{status}</p>
        </div>

        <Section>
          <div className="flex flex-col gap-8 lg:flex-row lg:gap-16">
            <div className="flex flex-1 flex-col gap-5">
              <Eyebrow>01 / THE MISSING LINK</Eyebrow>
              <h2 className={H2}>A wallet address is not a spending policy</h2>
            </div>
            <div className="flex flex-1 flex-col gap-4 text-base leading-relaxed text-ink-soft sm:text-lg">
              <p>
                A wallet address tells you where money can move from. It does not tell you whose agent this is, how much it may spend or until when. Today that information sits in each provider’s settings, in a different
                shape every time.
              </p>
              <p>ALMA writes it down once, in a form anyone can verify: the agent, the person or company it acts for, the authority it was given and the evidence of what it did.</p>
            </div>
          </div>
        </Section>

        <Section tint className="flex flex-col gap-8">
          <div className="flex flex-col gap-5">
            <Eyebrow>02 / FIVE QUESTIONS, ONE ACTOR</Eyebrow>
            <h2 className={H2}>Five questions. One actor.</h2>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {QUESTIONS.map((q) => (
              <div key={q.part} className="flex flex-col gap-2 rounded-card border border-line bg-white p-4 lg:p-5">
                <Eyebrow>{q.part}</Eyebrow>
                <h3 className="text-lg leading-tight text-ink">{q.question}</h3>
                <p className="text-sm leading-relaxed text-ink-soft">{q.answer}</p>
              </div>
            ))}
          </div>
        </Section>

        <Section className="flex flex-col gap-8">
          <div className="flex flex-col gap-5">
            <Eyebrow>03 / FROM ACTION TO EVIDENCE</Eyebrow>
            <h2 className={H2}>From action to evidence</h2>
            <p className={BODY}>Payment, then a signed receipt, then an entry in a tamper-evident log. What to conclude from that evidence stays with you: ALMA carries no global score.</p>
          </div>
          <div className="overflow-hidden rounded-card border border-line bg-white shadow-panel">
            <div className="flex min-h-12 items-center border-b border-line bg-surface px-4 sm:px-5">
              <Eyebrow>EVIDENCE CHAIN / NO GLOBAL SCORE</Eyebrow>
            </div>
            <ol className="grid gap-2.5 p-4 sm:grid-cols-2 sm:p-5 lg:grid-cols-5">
              {CHAIN.map((c, i) => (
                <li key={c.step} className="rounded-xl border border-line bg-note p-3.5">
                  <p className="flex items-center gap-1.5 text-sm font-extrabold text-ink">
                    {c.step}
                    {i < CHAIN.length - 1 ? <ArrowIcon className="size-4 text-purple" /> : <CheckIcon className="size-4 text-purple" />}
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-ink-soft">{c.detail}</p>
                </li>
              ))}
            </ol>
          </div>
        </Section>

        <Section tint>
          <div className="flex flex-col gap-8 lg:flex-row lg:gap-16">
            <div className="flex flex-1 flex-col gap-5">
              <Eyebrow>04 / WHAT ALMA DOES NOT DO</Eyebrow>
              <h2 className={H2}>A protocol, not a platform</h2>
            </div>
            <p className="flex-1 text-base leading-relaxed text-ink-soft sm:text-lg">
              ALMA does not hold funds, move money or decide whether a payment is allowed. It carries the policy. Enforcement happens where the money is: on a Safe, the Allowance Module contract enforces the allowance on
              chain, and on other rails the custodian or payment provider does. ALMA makes the authority and the evidence portable between them, so the same agent means the same thing everywhere.
            </p>
          </div>
        </Section>

        <Section className="flex flex-col items-start gap-8">
          <div className="flex flex-col gap-5">
            <Eyebrow>05 / START WITHOUT AN ACCOUNT</Eyebrow>
            <h2 className={H2}>Try it locally</h2>
            <p className={BODY}>Create an organization, an agent and a delegation with a spending cap in a few lines. No account and no network calls.</p>
          </div>
          <div className="w-full">
            <CodeBlock label="CREATE AN IDENTITY / TYPESCRIPT" code={CREATE_IDENTITY} wrap />
          </div>
          <ArrowLink href="/developers#verify-receipt">Full receipt verification example in Developers</ArrowLink>
        </Section>

        <Section tint className="flex flex-col items-start gap-8">
          <div className="flex flex-col gap-5">
            <Eyebrow>06 / TOOLS</Eyebrow>
            <h2 className={H2}>Tools</h2>
          </div>
          <div className="grid w-full gap-6 md:grid-cols-3">
            <Card eyebrow="COMMAND-LINE TOOL" title="ALMA Verifier">
              <p>
                Command-line tool that checks an agent’s identity, authority, limits and custody, and reports what actually enforces them: a guard in the agent process, the custody service, or the chain. Available on npm as{" "}
                <InlineLink href={npmUrl(VERIFIER_PACKAGE)}>{VERIFIER_PACKAGE}</InlineLink>.
              </p>
              <p className="mt-3">
                <ArrowLink href={VERIFIER_URL}>github.com/AdaSouls/alma-verifier</ArrowLink>
              </p>
            </Card>
            <Card eyebrow="PLANNED BROWSER TOOL" title="ALMA Studio">
              Create identities, delegations and evidence. Explore a local Soul workspace. No network. No account.
            </Card>
            <Card eyebrow="PLANNED BROWSER TOOL" title="ALMA Verify">
              Inspect signed receipts, reports and log proofs. Works offline, with issuer keys you choose to trust.
            </Card>
          </div>
        </Section>

        <Section className="flex flex-col items-start gap-8">
          <div className="flex flex-col gap-5">
            <Eyebrow>07 / WHO IT IS FOR</Eyebrow>
            <h2 className={H2}>Where to go next</h2>
          </div>
          <div className="grid w-full gap-6 md:grid-cols-3">
            <Card title="Running several agents that pay">
              <p>
                Put all of them under one spending policy with <AdaSouls />.
              </p>
              <p className="mt-3">
                <ArrowLink href={ADASOULS_SERVICES_URL}>adasouls.io/services</ArrowLink>
              </p>
            </Card>
            <Card title="Building agents">
              <p>Give your agent an identity, a delegation and receipts.</p>
              <p className="mt-3">
                <ArrowLink href="/developers">Developers</ArrowLink>
              </p>
            </Card>
            <Card title="Running a platform or marketplace">
              <p>Rank and admit agents on verifiable evidence.</p>
              <p className="mt-3">
                <ArrowLink href="/reputation">Reputation</ArrowLink>
              </p>
            </Card>
          </div>
        </Section>

        <Section tint>
          <div className="flex flex-col gap-8 lg:flex-row lg:gap-16">
            <div className="flex flex-1 flex-col gap-5">
              <Eyebrow>08 / OPEN AND INTEROPERABLE</Eyebrow>
              <h2 className={H2}>Built on shared foundations</h2>
            </div>
            <p className="flex-1 text-base leading-relaxed text-ink-soft sm:text-lg">
              ALMA refers to existing standards instead of rebuilding them: W3C Verifiable Credentials, DIDs, SD-JWT, RFC 8785, RFC 9162, Ed25519, CAIP-2 and CAIP-19, MCP. It works alongside AP2 mandates and ERC-8004
              registries.
            </p>
          </div>
        </Section>

        <Section>
          <div className="flex flex-col gap-10 lg:flex-row lg:gap-16">
            <div className="flex flex-1 flex-col items-start gap-6">
              <Eyebrow>09 / NEXT LAYER</Eyebrow>
              <h2 className={H2}>Evidence, not scores</h2>
              <p className={BODY}>Once an agent has authority and a record, others can decide whether to deal with it. ALMA standardizes the evidence and leaves the threshold to each application.</p>
              <ButtonLink href="/reputation">How reputation works</ButtonLink>
            </div>
            <div className="flex min-w-0 flex-1 flex-col gap-3">
              <CodeBlock label="YAML / APPLICATION POLICY" code={POLICY} />
              <p className="text-xs leading-relaxed text-ink-soft">One application’s threshold, not a protocol-wide judgment.</p>
            </div>
          </div>
        </Section>

        <Section tint className="flex flex-col items-start gap-6">
          <Eyebrow>10 / OPEN SOURCE</Eyebrow>
          <h2 className={H2}>Open source, in the open</h2>
          <p className={BODY}>
            Draft spec {SPEC}. MIT licensed. Current release: @adasouls/alma-core {versions.core}.
          </p>
          <p className="flex flex-wrap gap-x-6 gap-y-2">
            <ArrowLink href={SPEC_URL}>Spec on GitHub</ArrowLink>
            <ArrowLink href={npmUrl("@adasouls/alma-core")}>npm</ArrowLink>
            <ArrowLink href={CHANGELOG_URL}>Changelog</ArrowLink>
            <ArrowLink href={ISSUES_URL}>Issues</ArrowLink>
          </p>
        </Section>

        <Section dark className="flex flex-col items-start gap-5">
          <Eyebrow tone="onDark">11 / OPTIONAL HOSTED PLATFORM</Eyebrow>
          <h2 className="text-[clamp(2rem,4vw,3.5rem)] text-white">
            Build with the protocol.
            <br />
            Run with <AdaSouls />.
          </h2>
          <p className="max-w-xl text-base leading-relaxed text-plum-soft">
            ALMA is free to use on its own. <AdaSouls /> is the hosted control layer built on it: one spending policy for all your agents, enforced across your wallets and providers. The hosted API is not open yet.
          </p>
          <ButtonLink href={ADASOULS_TEAMS_URL} variant="light">
            AdaSouls for teams
          </ButtonLink>
        </Section>

        <Section className="flex flex-col items-start gap-8">
          <div className="flex flex-col gap-5">
            <Eyebrow>FAQ</Eyebrow>
            <h2 className={H2}>Frequently asked questions</h2>
          </div>
          <Faq items={FAQ} />
        </Section>
      </main>
      <Footer />
    </>
  );
}
