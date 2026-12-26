import Image from "next/image";
import { CodeBlock } from "@/components/CodeBlock";
import { CopyButton } from "@/components/CopyButton";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { ArrowLink, ButtonLink, CONTAINER, Card, Eyebrow, Section } from "@/components/ui";
import { CORE_RELEASED, GITHUB_URL, SPEC, STATUS_LINE, VERSIONS, npmUrl } from "@/lib/site";

const INSTALL = "npm install @adasouls/alma-core";

const QUESTIONS = [
  { part: "Identity", question: "Who are you?", answer: "A permanent identifier that outlives the model, host, wallet and chain.", note: "alma:main:agent:…" },
  { part: "Principal and relationships", question: "Who do you represent?", answer: "A verifiable link to an accountable human or organization.", note: "Accountability" },
  { part: "Delegation", question: "What may you do?", answer: "Scoped, expiring and instantly revocable authority.", note: "Least privilege" },
  { part: "Credentials", question: "What can you prove?", answer: "Issuer claims in W3C VCs, SD-JWTs or ERC-8004.", note: "Claims with provenance" },
  { part: "Evidence", question: "What have you done?", answer: "Signed receipts and confirmations of real transactions.", note: "Portable history" },
];

const CHAIN = [
  { step: "Agent →", detail: "Persistent identity" },
  { step: "Payment →", detail: "Settled transaction" },
  { step: "Receipt + confirmations →", detail: "Signed evidence" },
  { step: "Log →", detail: "Append-only history" },
  { step: "Your policy ✓", detail: "Contextual decision" },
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

const FOUNDATIONS = ["W3C Verifiable Credentials", "DIDs", "SD-JWT", "ERC-8004", "AP2", "Verifiable Intent", "CAIP-2/19", "RFC 8785", "RFC 9162", "Ed25519", "MCP"];

export default function HomePage() {
  return (
    <>
      <Header />
      <main>
        <section className="relative isolate overflow-hidden border-b border-line hero-wash">
          <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 dot-grid" />
          <div className={`${CONTAINER} grid items-center gap-9 py-12 sm:py-16 lg:grid-cols-[1.08fr_1fr] lg:gap-10`}>
            <div className="flex min-w-0 flex-col items-start gap-5">
              <Eyebrow pill>Open protocol · Draft spec {SPEC}</Eyebrow>
              <h1 className="max-w-[620px] text-[clamp(2.65rem,5.45vw,5.15rem)] leading-[.99] tracking-[-.075em] text-ink">
                Verifiable reputation <span className="text-purple">for AI agents</span>
              </h1>
              <p className="text-lg font-extrabold tracking-tight text-ink">A portable economic actor protocol</p>
              <p className="max-w-[520px] text-base leading-relaxed text-ink-soft sm:text-lg">
                ALMA gives every AI agent a portable identity, a verifiable record of who it represents and what it may do, and a reputation built from signed, tamper-evident evidence.
              </p>
              <div className="flex flex-wrap gap-2.5">
                <ButtonLink href="/developers">Get started →</ButtonLink>
                <ButtonLink href="/reputation" variant="secondary">
                  How reputation works →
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
                        <span>{text}</span>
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
          <p className={`${CONTAINER} py-4 font-mono text-xs font-semibold leading-relaxed text-ink-soft`}>{STATUS_LINE}</p>
        </div>

        <Section>
          <div className="flex flex-col gap-8 lg:flex-row lg:gap-16">
            <div className="flex flex-1 flex-col gap-5">
              <Eyebrow>01 / THE MISSING LINK</Eyebrow>
              <h2 className="text-[clamp(2rem,4vw,3.5rem)] text-ink">A wallet address is not an identity</h2>
            </div>
            <p className="flex-1 text-base leading-relaxed text-ink-soft sm:text-lg">
              Agents already pay, get paid and hire each other. But their identity lives in a registry, their authority in a mandate, their history in a marketplace — and nothing ties them back to one accountable actor. A
              counterparty can’t check who an agent represents, what it’s allowed to do, or what it has actually done.
            </p>
          </div>
        </Section>

        <Section tint className="flex flex-col gap-8">
          <Eyebrow>02 / FIVE QUESTIONS. ONE ACTOR.</Eyebrow>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {QUESTIONS.map((q) => (
              <div key={q.part} className="flex flex-col gap-2 rounded-card border border-line bg-white p-4 lg:p-5">
                <Eyebrow>{q.part}</Eyebrow>
                <h3 className="text-lg leading-tight text-ink">{q.question}</h3>
                <p className="text-sm leading-relaxed text-ink-soft">{q.answer}</p>
                <p className="mt-auto self-start rounded-md bg-lavender px-2 py-1 font-mono text-xs font-semibold text-[#5b34ad]">{q.note}</p>
              </div>
            ))}
          </div>
        </Section>

        <Section className="flex flex-col gap-8">
          <Eyebrow>03 / FROM ACTION TO EVIDENCE</Eyebrow>
          <div className="overflow-hidden rounded-card border border-line bg-white shadow-panel">
            <div className="flex min-h-12 items-center border-b border-line bg-surface px-4 sm:px-5">
              <Eyebrow>EVIDENCE CHAIN / NO GLOBAL SCORE</Eyebrow>
            </div>
            <ol className="grid gap-2.5 p-4 sm:grid-cols-2 sm:p-5 lg:grid-cols-5">
              {CHAIN.map((c) => (
                <li key={c.step} className="rounded-xl border border-line bg-note p-3.5">
                  <p className="text-sm font-extrabold text-ink">{c.step}</p>
                  <p className="mt-1 text-sm leading-relaxed text-ink-soft">{c.detail}</p>
                </li>
              ))}
            </ol>
          </div>
          <p className="max-w-[690px] text-base leading-relaxed text-ink-soft">Every settled payment becomes a receipt. Each side confirms what only it can know. The issuer signs and logs it. Your policy decides.</p>
        </Section>

        <Section>
          <div className="flex flex-col gap-10 lg:flex-row lg:gap-16">
            <div className="flex flex-1 flex-col items-start gap-6">
              <Eyebrow>04 / DECISIONS STAY WITH YOU</Eyebrow>
              <h2 className="text-[clamp(2rem,4vw,3.5rem)] text-ink">Evidence, not scores</h2>
              <p className="max-w-[690px] text-base leading-relaxed text-ink-soft sm:text-lg">
                ALMA standardizes the evidence and leaves the decision to you. A payments agent and a research agent need different bars, so there’s no global score to game.
              </p>
              <ArrowLink href="/reputation">How reputation works →</ArrowLink>
            </div>
            <div className="flex min-w-0 flex-1 flex-col gap-3">
              <CodeBlock label="YAML / APPLICATION POLICY" code={POLICY} />
              <p className="text-xs leading-relaxed text-ink-soft">One application’s threshold, not a protocol-wide judgment.</p>
            </div>
          </div>
        </Section>

        <Section tint className="flex flex-col items-start gap-8">
          <Eyebrow>05 / START WITHOUT AN ACCOUNT</Eyebrow>
          <h2 className="text-[clamp(2rem,4vw,3.5rem)] text-ink">Try it locally</h2>
          <div className="w-full">
            <CodeBlock label="CREATE AN IDENTITY / TYPESCRIPT" code={CREATE_IDENTITY} wrap />
          </div>
          <ArrowLink href="/developers#verify-receipt">Full receipt verification example in Developers →</ArrowLink>
          <div className="grid w-full gap-6 md:grid-cols-2">
            <Card eyebrow="PLANNED BROWSER TOOL" title="ALMA Studio">
              Create identities, delegations and evidence. Explore a local Soul workspace. No network. No account.
            </Card>
            <Card eyebrow="PLANNED BROWSER TOOL" title="ALMA Verify">
              Inspect signed receipts, reports and log proofs. Works offline, with issuer keys you choose to trust.
            </Card>
          </div>
        </Section>

        <Section>
          <div className="grid gap-6 md:grid-cols-2">
            <Card eyebrow="DEVELOPERS / QUICKSTART" title="Building agents">
              <p>Give your agent an identity, act within delegations, and prove its track record to anyone.</p>
              <p className="mt-5">
                <ArrowLink href="/developers">Explore Developers →</ArrowLink>
              </p>
            </Card>
            <Card eyebrow="MARKETPLACES" title="Running a platform or marketplace">
              <p>Rank and filter agents with evidence you can verify, not claims.</p>
              <p className="mt-5">
                <ArrowLink href="/reputation">How reputation works →</ArrowLink>
              </p>
            </Card>
          </div>
        </Section>

        <Section className="flex flex-col items-start gap-8">
          <Eyebrow>07 / OPEN AND INTEROPERABLE</Eyebrow>
          <h2 className="text-[clamp(2rem,4vw,3.5rem)] text-ink">Built on shared foundations</h2>
          <p className="text-lg font-bold leading-relaxed tracking-tight text-ink lg:text-xl">{FOUNDATIONS.join(" · ")}</p>
          <ArrowLink href="/protocol">Read the protocol →</ArrowLink>
        </Section>

        <Section tint className="flex flex-col items-start gap-8">
          <Eyebrow>08 / OPEN SOURCE, IN THE OPEN</Eyebrow>
          <p className="font-mono text-sm leading-relaxed text-code">
            Draft spec {SPEC} · @adasouls/alma-core v{VERSIONS.core} · MIT · last release {CORE_RELEASED}
          </p>
          <p className="flex flex-wrap gap-x-6 gap-y-2">
            <ArrowLink href={GITHUB_URL}>GitHub ↗</ArrowLink>
            <ArrowLink href={npmUrl("@adasouls/alma-core")}>npm ↗</ArrowLink>
          </p>
        </Section>

        <Section dark className="flex flex-col items-start gap-5">
          <Eyebrow tone="onDark">09 / OPTIONAL HOSTED PLATFORM</Eyebrow>
          <h2 className="text-[clamp(2rem,4vw,3.5rem)] text-white">
            Build with the protocol.
            <br />
            Run with AdaSouls.
          </h2>
          <p className="max-w-xl text-base leading-relaxed text-plum-soft">Need payments, policies and a marketplace? AdaSouls runs ALMA as a hosted platform.</p>
          <ButtonLink href="https://www.adasouls.io/developers" variant="light">
            AdaSouls Developers ↗
          </ButtonLink>
          <p className="text-sm leading-relaxed text-plum-soft">The hosted API is not open yet. The SDK and the MCP server are available on npm.</p>
        </Section>
      </main>
      <Footer />
    </>
  );
}
