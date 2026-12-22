import { useEffect, useState } from "react";
import Figure2 from "./components/Figure2";
import { Callout, Card, Mono, Section } from "./components/Primitives";
import {
  CANONICAL_REF,
  CONDUIT,
  FUTURE_WORK,
  LIMITS,
  MODULES,
  NEURO_GROUNDING,
  PARENT_DOIS,
  PARENT_TITLE,
  SPEC_TABLE,
  SUBSTRATE_TABLE,
  AUTHOR,
} from "./data/corpusCallosum";

type Side = "evaluative" | "generative" | "conduit";

const NAV = [
  { id: "preamble", label: "Preamble" },
  { id: "neurobiology", label: "Neurobiology" },
  { id: "schematic", label: "Figure 2" },
  { id: "modules", label: "Modules" },
  { id: "conduit", label: "Conduit" },
  { id: "specification", label: "Specification" },
  { id: "taxonomy", label: "Taxonomy" },
  { id: "limitations", label: "Limits" },
];

export default function App() {
  const [active, setActive] = useState<Side | null>(null);
  const [running, setRunning] = useState(true);
  const [scrolled, setScrolled] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const copyRef = async () => {
    try {
      await navigator.clipboard.writeText(CANONICAL_REF);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="min-h-screen bg-white font-sans text-zinc-900 antialiased">
      {/* ================= HEADER / MASTHEAD ================= */}
      <header
        className={`sticky top-0 z-50 border-b transition-all duration-300 ${
          scrolled
            ? "border-zinc-200 bg-white/90 backdrop-blur-md"
            : "border-transparent bg-white/60 backdrop-blur-sm"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-6 py-3.5 sm:px-8">
          <a href="#top" className="group flex shrink-0 items-center gap-3">
            <svg
              viewBox="0 0 40 40"
              className="h-9 w-9 shrink-0"
              aria-hidden="true"
            >
              <rect x="2" y="2" width="36" height="36" rx="7" fill="#18181b" />
              <circle cx="12" cy="20" r="4.4" fill="#2b6cb0" />
              <circle cx="28" cy="20" r="4.4" fill="#c53030" />
              <path
                d="M16 20 h8"
                stroke="#a78bfa"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeDasharray="2.6 2.2"
              />
            </svg>
            <span className="hidden lg:block">
              <span className="block text-[13px] leading-tight font-bold tracking-tight whitespace-nowrap text-zinc-900">
                The Synthetic Corpus Callosum
              </span>
              <span className="block font-mono text-[10px] leading-tight tracking-tight whitespace-nowrap text-zinc-500">
                {CANONICAL_REF}
              </span>
            </span>
          </a>

          <nav className="hidden min-w-0 flex-1 items-center justify-center gap-0.5 xl:flex">
            {NAV.map((n) => (
              <a
                key={n.id}
                href={`#${n.id}`}
                className="rounded-md px-2 py-1.5 text-[12.5px] font-medium whitespace-nowrap text-zinc-600 transition hover:bg-zinc-100 hover:text-zinc-900"
              >
                {n.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={copyRef}
              title="Copy canonical reference token"
              className="inline-flex items-center gap-1.5 rounded-md border border-zinc-200 bg-zinc-50 px-2.5 py-1.5 font-mono text-[11px] font-medium whitespace-nowrap text-zinc-700 transition hover:border-zinc-300 hover:bg-zinc-100"
            >
              <span
                className={`h-1.5 w-1.5 shrink-0 rounded-full ${
                  copied ? "bg-emerald-500" : "bg-violet-500"
                }`}
              />
              {copied ? "Copied" : CANONICAL_REF}
            </button>
            <a
              href={`https://doi.org/${PARENT_DOIS}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden rounded-md bg-zinc-900 px-3 py-1.5 text-[13px] font-semibold whitespace-nowrap text-white transition hover:bg-zinc-700 lg:inline-block"
            >
              Parent Theory ↗
            </a>
          </div>
        </div>
      </header>

      {/* ================= HERO ================= */}
      <section id="top" className="relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(1100px 520px at 12% -8%, rgba(43,108,176,0.13), transparent 60%), radial-gradient(900px 460px at 88% 0%, rgba(197,48,48,0.11), transparent 58%), radial-gradient(700px 400px at 50% 110%, rgba(128,58,237,0.10), transparent 60%)",
          }}
        />
        <div className="relative mx-auto max-w-6xl px-6 pt-20 pb-16 sm:px-8 md:pt-28 md:pb-24">
          <div className="flex flex-wrap items-center gap-3 text-[11px] font-semibold tracking-[0.18em] uppercase">
            <span className="rounded-full border border-violet-200 bg-violet-50 px-3 py-1 text-violet-800">
              Section 5 · Functional Metaphor
            </span>
            <span className="rounded-full border border-zinc-200 bg-white px-3 py-1 text-zinc-600">
              Neurocybernetics · Substrate Taxonomy
            </span>
            <span className="rounded-full border border-zinc-200 bg-white px-3 py-1 font-mono text-zinc-600">
              {CANONICAL_REF}
            </span>
          </div>

          <h1 className="mt-8 max-w-4xl text-4xl leading-[1.08] font-bold tracking-tight text-balance text-zinc-950 sm:text-5xl md:text-6xl lg:text-[4.1rem]">
            The Synthetic Corpus Callosum
            <span className="mt-3 block bg-gradient-to-r from-blue-700 via-violet-600 to-red-700 bg-clip-text text-transparent">
              Functional Commissural Conduits in Cybernetic Systems
            </span>
          </h1>

          <p className="mt-8 max-w-3xl text-lg leading-relaxed text-zinc-600 md:text-xl">
            An engineering metaphor for the division of labour between human
            evaluative agency and automated generative synthesis — bridged by
            a communicative conduit of tightly-coupled, low-latency exchange.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a
              href="#schematic"
              className="inline-flex items-center gap-2 rounded-lg bg-zinc-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-zinc-700"
            >
              Explore Figure 2
              <span aria-hidden="true">→</span>
            </a>
            <a
              href={`https://doi.org/${PARENT_DOIS}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-zinc-300 bg-white px-5 py-3 text-sm font-semibold text-zinc-800 transition hover:border-zinc-400 hover:bg-zinc-50"
            >
              <Mono className="text-zinc-500">{PARENT_DOIS}</Mono>
            </a>
          </div>

          {/* Provenance block */}
          <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <Stat label="Canonical Standard" value={CANONICAL_REF} mono />
            <Stat label="Parent Framework" value="Bio-Silicon Synaptism" />
            <Stat label="Archive" value="Zenodo Open Science" />
            <Stat label="DOI" value={PARENT_DOIS} mono />
          </div>

          <p className="mt-8 max-w-3xl text-sm leading-relaxed text-zinc-500">
            This document is a sub-component exposition of{" "}
            <a
              href={`https://doi.org/${PARENT_DOIS}`}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-violet-700 underline decoration-violet-300 underline-offset-2 hover:text-violet-900"
            >
              {PARENT_TITLE}
            </a>{" "}
            by {AUTHOR} (2026). All technical content herein is derived strictly
            from Section 5 of that work. Canonical reference token:{" "}
            <Mono className="font-semibold text-zinc-800">{CANONICAL_REF}</Mono>.
          </p>
        </div>
      </section>

      {/* ================= PREAMBLE ================= */}
      <Section
        id="preamble"
        eyebrow="§ 0 · Framing Statement"
        title="An engineering metaphor, not an anatomical claim"
        lede={
          <>
            Section 5 opens with a deliberate methodological qualification. The
            Synthetic Corpus Callosum is introduced{" "}
            <em>as an engineering metaphor</em> — a device for structuring the
            operational division of labor — and is explicitly{" "}
            <strong>without relying on folk-psychological myths regarding
            lateralized brain hemisphere functions</strong>.
          </>
        }
      >
        <div className="grid gap-6 lg:grid-cols-[1.35fr_1fr]">
          <Card className="space-y-5">
            <p className="leading-relaxed text-zinc-700">
              The value of the metaphor is not ontological but architectural. It
              supplies a compact vocabulary for a division of labor that is
              otherwise difficult to specify: one participant supplies
              <em> meaning</em>, the other supplies
              <em> combinatorial reach</em>, and the exchange between them is
              itself treated as a first-class engineering component rather than
              an incidental user interface.
            </p>
            <p className="leading-relaxed text-zinc-700">
              Reading the architecture in these terms yields three functional
              components — an <strong>Evaluative Module</strong>, a{" "}
              <strong>Generative Module</strong>, and a{" "}
              <strong>Communicative Conduit</strong> — each with a distinct
              remit, a distinct failure mode, and a distinct computational
              profile. The remainder of this document specifies each in turn.
            </p>
            <Callout label="Interpretive Constraint" tone="amber">
              The paper is conceptual. The Hebbian mapping functions as an
              organizing cybernetic analogy rather than a demonstrated
              equivalence across biological and semiconductor physics, and the
              tenets have not been subjected to controlled empirical trials.
            </Callout>
          </Card>

          <div className="space-y-4">
            <Card>
              <div className="mb-3 text-[11px] font-bold tracking-[0.18em] text-violet-700 uppercase">
                The Three Components
              </div>
              <ol className="space-y-3">
                {MODULES.map((m, i) => (
                  <li key={m.id} className="flex gap-3">
                    <span
                      className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[10px] font-bold text-white"
                      style={{ background: m.accent }}
                    >
                      {i + 1}
                    </span>
                    <div>
                      <div className="text-sm font-semibold text-zinc-900">
                        {m.title}
                      </div>
                      <div
                        className="text-xs font-medium"
                        style={{ color: m.accent }}
                      >
                        {m.subtitle}
                      </div>
                    </div>
                  </li>
                ))}
                <li className="flex gap-3">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-zinc-900 text-[10px] font-bold text-white">
                    4
                  </span>
                  <div>
                    <div className="text-sm font-semibold text-zinc-900">
                      {CONDUIT.title}
                    </div>
                    <div className="text-xs font-medium text-zinc-500">
                      {CONDUIT.subtitle}
                    </div>
                  </div>
                </li>
              </ol>
            </Card>

            <Card className="bg-zinc-900 text-zinc-100">
              <div className="mb-2 text-[11px] font-bold tracking-[0.18em] text-violet-300 uppercase">
                Provenance
              </div>
              <div className="space-y-1.5 font-mono text-[12px] leading-relaxed">
                <div className="text-zinc-400">source_section</div>
                <div>§5 — Functional Metaphor</div>
                <div className="text-zinc-400">canonical_standard</div>
                <div className="text-violet-300">{CANONICAL_REF}</div>
                <div className="text-zinc-400">parent_doi</div>
                <div>{PARENT_DOIS}</div>
              </div>
            </Card>
          </div>
        </div>
      </Section>

      {/* ================= NEUROBIOLOGY ================= */}
      <Section
        id="neurobiology"
        eyebrow="§ 1 · Neurobiological Analogy"
        title="Split-brain dynamics and the density of the commissural tract"
        tone="dark"
        lede={NEURO_GROUNDING.lead}
      >
        <div className="grid gap-6 lg:grid-cols-3">
          <Card className="border-zinc-800 bg-zinc-900 text-zinc-200">
            <div className="mb-3 flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-blue-500" />
              <span className="text-[11px] font-bold tracking-[0.18em] text-blue-300 uppercase">
                Observation
              </span>
            </div>
            <p className="text-sm leading-relaxed text-zinc-300">
              The corpus callosum is a <strong>dense tract</strong> facilitating
              cross-hemispheric communication. Its density is the operative
              property: the architecture is not a wire so much as a bandwidth
              budget.
            </p>
          </Card>

          <Card className="border-zinc-800 bg-zinc-900 text-zinc-200">
            <div className="mb-3 flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-red-500" />
              <span className="text-[11px] font-bold tracking-[0.18em] text-red-300 uppercase">
                Intervention
              </span>
            </div>
            <p className="text-sm leading-relaxed text-zinc-300">
              Severing this conduit <strong>impairs inter-hemispheric
              signaling</strong>. The experimental lesion is the proof
              obligation: capability that cannot be shown to depend on the
              conduit cannot be claimed for it.
            </p>
          </Card>

          <Card className="border-zinc-800 bg-zinc-900 text-zinc-200">
            <div className="mb-3 flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-violet-400" />
              <span className="text-[11px] font-bold tracking-[0.18em] text-violet-300 uppercase">
                Consequence
              </span>
            </div>
            <p className="text-sm leading-relaxed text-zinc-300">
              Complex multi-modal behaviors <strong>rely upon coordinated
              communicative exchange</strong> between specialized structures.
              Integration is a prerequisite for the higher-order behavior, not
              a decorative addition.
            </p>
          </Card>
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_1.1fr]">
          <Card className="border-zinc-800 bg-zinc-900 text-zinc-200">
            <div className="mb-4 text-[11px] font-bold tracking-[0.18em] text-zinc-400 uppercase">
              Split-Brain Evidence Base
            </div>
            <ul className="space-y-4">
              {NEURO_GROUNDING.citations.map((c) => (
                <li
                  key={c.key}
                  className="border-l-2 border-zinc-700 pl-4 text-sm leading-relaxed text-zinc-400"
                >
                  <span className="font-semibold text-zinc-100">{c.key}</span>
                  <br />
                  {c.text}
                </li>
              ))}
            </ul>
          </Card>

          <Card className="border-zinc-800 bg-zinc-900 text-zinc-200">
            <div className="mb-4 text-[11px] font-bold tracking-[0.18em] text-zinc-400 uppercase">
              Transfer of the Analogy
            </div>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-zinc-700 text-[11px] tracking-wider text-zinc-400 uppercase">
                    <th className="py-2 pr-4 font-semibold">Neurobiological</th>
                    <th className="py-2 pr-4 font-semibold">Cybernetic</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-800">
                  {[
                    [
                      "Cross-hemispheric tract",
                      "Bi-directional human–machine loop",
                    ],
                    [
                      "Severing the conduit",
                      "Coordination friction; loss of coupling",
                    ],
                    [
                      "Specialized hemispheric structures",
                      "Evaluative + Generative modules",
                    ],
                    [
                      "Unified conscious awareness",
                      "Distributed functional cognitive system",
                    ],
                  ].map(([a, b]) => (
                    <tr key={a}>
                      <td className="py-2.5 pr-4 text-zinc-300">{a}</td>
                      <td className="py-2.5 pr-4 font-medium text-violet-300">
                        {b}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-5 border-t border-zinc-800 pt-4 text-xs leading-relaxed text-zinc-500">
              {NEURO_GROUNDING.caveat}
            </p>
          </Card>
        </div>
      </Section>

      {/* ================= FIGURE 2 ================= */}
      <Section
        id="schematic"
        eyebrow="§ 2 · Reconstruction"
        title="Figure 2 — the functional schematic, rebuilt as an interactive instrument"
        lede="The original figure is reproduced below as a live vector schematic. Click any node to isolate its function within the coupled loop; the signal animation traces the prompt/response feedback path."
      >
        <Figure2
          active={active}
          onSelect={setActive}
          running={running}
          onToggleRunning={() => setRunning((r) => !r)}
        />

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {MODULES.map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() =>
                setActive(active === m.id ? null : (m.id as Side))
              }
              className={`rounded-xl border p-5 text-left transition ${
                active === m.id
                  ? "border-transparent shadow-md ring-2"
                  : "border-zinc-200 bg-white hover:border-zinc-300 hover:shadow-sm"
              }`}
              style={
                active === m.id
                  ? ({
                      "--tw-ring-color": m.accent,
                      background: `${m.accent}0d`,
                    } as React.CSSProperties)
                  : undefined
              }
            >
              <div className="flex items-center gap-2">
                <span
                  className="h-2.5 w-2.5 rounded-full"
                  style={{ background: m.accent }}
                />
                <span
                  className="text-[11px] font-bold tracking-[0.16em] uppercase"
                  style={{ color: m.accent }}
                >
                  {m.role}
                </span>
              </div>
              <div className="mt-2 text-base font-bold text-zinc-900">
                {m.title}
              </div>
              <div className="text-sm font-medium" style={{ color: m.accent }}>
                {m.subtitle}
              </div>
              <p className="mt-3 text-sm leading-relaxed text-zinc-600">
                {m.functionalDescription}
              </p>
            </button>
          ))}
        </div>
      </Section>

      {/* ================= MODULES ================= */}
      <Section
        id="modules"
        eyebrow="§ 3 · Module Specifications"
        title="Two specialized nodes, two incompatible computational profiles"
        lede="The metaphor is only useful if the two nodes are genuinely differentiated. Each module is specified below along the dimensions that separate them: substrate, operation, output class, and failure mode."
      >
        <div className="grid gap-6 lg:grid-cols-2">
          {MODULES.map((m) => (
            <Card key={m.id} className="flex flex-col">
              <div
                className="-mx-6 -mt-6 mb-6 h-1.5 rounded-t-xl"
                style={{ background: m.accent }}
              />
              <div
                className="mb-1 text-[11px] font-bold tracking-[0.18em] uppercase"
                style={{ color: m.accent }}
              >
                {m.role}
              </div>
              <h3 className="text-2xl font-bold tracking-tight text-zinc-900">
                {m.title}
              </h3>
              <div className="mt-1 text-base font-semibold" style={{ color: m.accent }}>
                {m.subtitle}
              </div>

              <p className="mt-5 text-sm leading-relaxed text-zinc-600">
                {m.functionalDescription}
              </p>

              <div className="mt-6 rounded-lg border border-zinc-200 bg-zinc-50 p-4">
                <div className="mb-2 text-[11px] font-bold tracking-[0.16em] text-zinc-500 uppercase">
                  Declared Functions
                </div>
                <ul className="space-y-2">
                  {m.duties.map((d) => (
                    <li
                      key={d}
                      className="flex gap-2.5 text-sm leading-snug text-zinc-800"
                    >
                      <span
                        className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full"
                        style={{ background: m.accent }}
                      />
                      {d}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-4 rounded-lg border border-dashed border-zinc-300 p-4">
                <div className="mb-2 text-[11px] font-bold tracking-[0.16em] text-zinc-500 uppercase">
                  Functional Vector
                </div>
                <p className="text-sm leading-relaxed text-zinc-700">
                  {m.vector}
                </p>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-3">
                <MiniFact
                  label="Primary Role"
                  value={m.duties[0]}
                  accent={m.accent}
                />
                <MiniFact
                  label="Power"
                  value={
                    m.id === "evaluative" ? "~20 W metabolic" : "~300–1,200+ W"
                  }
                  accent={m.accent}
                />
              </div>
            </Card>
          ))}
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-3">
          <Callout label="Evaluative · Qualitative" tone="sky">
            The evaluative node contributes what the generative node structurally
            cannot: <strong>normative intent</strong>, salience, and the
            situated judgement of whether a candidate is acceptable. Its outputs
            are decisions and constraints, not candidates.
          </Callout>
          <Callout label="Generative · Combinatorial" tone="amber">
            The generative node contributes <strong>breadth of reach</strong> —
            high-dimensional vector space traversal and syntactic candidate
            synthesis across extensive contexts. Its outputs are structural
            variants, subject to the evaluator.
          </Callout>
          <Callout label="Joint" tone="emerald">
            Neither module attains its full systemic utility in isolation. The
            division of labor is only productive when the coupling is
            <em> bidirectional and temporally disciplined</em>.
          </Callout>
        </div>
      </Section>

      {/* ================= CONDUIT ================= */}
      <Section
        id="conduit"
        eyebrow="§ 4 · The Communicative Conduit"
        title="The interface is an engineered component, not a peripheral"
        tone="dark"
        lede={CONDUIT.functionalDescription}
      >
        <div className="grid gap-6 lg:grid-cols-[1fr_1.1fr]">
          <Card className="border-zinc-800 bg-zinc-900 text-zinc-200">
            <div className="mb-4 text-[11px] font-bold tracking-[0.18em] text-violet-300 uppercase">
              Conduit Characteristics
            </div>
            <dl className="space-y-5">
              {[
                {
                  t: "Pacing",
                  d: "Biological cognitive pacing governs the session. Exchange is asynchronous by nature and must be rhythmically matched, not merely available.",
                },
                {
                  t: "Latency matching",
                  d: "The conduit synchronizes exchange between structures operating at radically different speeds — a ~20 W metabolic budget against a ~300–1,200+ W accelerator module.",
                },
                {
                  t: "Prompt–response feedback loop",
                  d: "Structured framing precedes inference; critique returns along the same channel and constrains the next generation. The loop closes.",
                },
              ].map((x) => (
                <div key={x.t}>
                  <dt className="text-sm font-bold text-white">{x.t}</dt>
                  <dd className="mt-1 text-sm leading-relaxed text-zinc-400">
                    {x.d}
                  </dd>
                </div>
              ))}
            </dl>
          </Card>

          <Card className="border-zinc-800 bg-zinc-900 text-zinc-200">
            <div className="mb-4 text-[11px] font-bold tracking-[0.18em] text-zinc-400 uppercase">
              Conduit Channel Map
            </div>
            <div className="space-y-3">
              {[
                {
                  label: "Channel 1 · Prompt (dashed, outbound)",
                  from: "Evaluative",
                  to: "Generative",
                  tone: "text-blue-300",
                },
                {
                  label: "Channel 2 · Response (solid, inbound)",
                  from: "Generative",
                  to: "Evaluative",
                  tone: "text-red-300",
                },
                {
                  label: "Channel 3 · Candidate stream (dashed)",
                  from: "Evaluative",
                  to: "Generative",
                  tone: "text-blue-300",
                },
                {
                  label: "Channel 4 · Validation (solid, thin)",
                  from: "Generative",
                  to: "Evaluative",
                  tone: "text-red-300",
                },
              ].map((c) => (
                <div
                  key={c.label}
                  className="rounded-lg border border-zinc-800 bg-zinc-950/60 p-3.5"
                >
                  <div className="text-sm font-semibold text-zinc-100">
                    {c.label}
                  </div>
                  <div className={`mt-1 font-mono text-[11px] ${c.tone}`}>
                    {c.from} → {c.to}
                  </div>
                </div>
              ))}
            </div>
            <p className="mt-5 border-t border-zinc-800 pt-4 text-xs leading-relaxed text-zinc-500">
              The channel topology is a functional reconstruction of the
              prompt/response feedback loop depicted in Figure 2 of the source
              work; it is illustrative of the coupling structure, not an
              additional empirical claim of the paper.
            </p>
          </Card>
        </div>
      </Section>

      {/* ================= SPECIFICATION ================= */}
      <Section
        id="specification"
        eyebrow="§ 5 · Technical Specification"
        title="Canonical parameter table"
        lede="Operational parameters for the three components, stated against the canonical reference token of the parent framework."
      >
        <div className="overflow-hidden rounded-xl border border-zinc-200 bg-white shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-200 bg-zinc-900 px-5 py-3.5">
            <span className="font-mono text-sm font-bold tracking-tight text-violet-300">
              {CANONICAL_REF}
            </span>
            <span className="font-mono text-[11px] text-zinc-400">
              synthetic-corpus-callosum.spec.json — Section 5
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[880px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-zinc-200 bg-zinc-50 text-[11px] tracking-[0.14em] text-zinc-500 uppercase">
                  <th className="px-5 py-3 font-bold">Parameter</th>
                  <th className="px-5 py-3 font-bold text-blue-700">
                    Evaluative Module
                  </th>
                  <th className="px-5 py-3 font-bold text-red-700">
                    Generative Module
                  </th>
                  <th className="px-5 py-3 font-bold text-zinc-700">
                    Communicative Conduit
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-100">
                {SPEC_TABLE.map((r) => (
                  <tr key={r.parameter} className="transition hover:bg-zinc-50">
                    <td className="px-5 py-3.5 font-semibold text-zinc-900">
                      {r.parameter}
                    </td>
                    <td className="px-5 py-3.5 text-zinc-600">{r.evaluative}</td>
                    <td className="px-5 py-3.5 text-zinc-600">{r.generative}</td>
                    <td className="px-5 py-3.5 text-zinc-600">{r.conduit}</td>
                  </tr>
                ))}
                <tr className="bg-violet-50/50">
                  <td className="px-5 py-3.5 font-semibold text-zinc-900">
                    Canonical Reference Token
                  </td>
                  <td
                    colSpan={3}
                    className="px-5 py-3.5 font-mono text-sm font-bold tracking-tight text-violet-800"
                  >
                    {CANONICAL_REF}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div className="mt-6 grid gap-5 md:grid-cols-3">
          <Card className="border-violet-200 bg-violet-50/60">
            <div className="text-[11px] font-bold tracking-[0.18em] text-violet-700 uppercase">
              Canonical Token
            </div>
            <div className="mt-2 font-mono text-xl font-bold tracking-tight text-violet-900">
              {CANONICAL_REF}
            </div>
            <p className="mt-3 text-xs leading-relaxed text-violet-800/80">
              The exact canonical web token of the parent framework, reproduced
              verbatim. Retained across specification, metadata, and footer.
            </p>
          </Card>
          <Card>
            <div className="text-[11px] font-bold tracking-[0.18em] text-zinc-500 uppercase">
              Parent Theory
            </div>
            <div className="mt-2 text-lg leading-snug font-bold text-zinc-900">
              Bio-Silicon Synaptism
            </div>
            <p className="mt-1 text-sm text-zinc-600">by {AUTHOR} (2026)</p>
            <a
              href={`https://doi.org/${PARENT_DOIS}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-block font-mono text-xs font-medium text-violet-700 underline decoration-violet-300 underline-offset-2 hover:text-violet-900"
            >
              doi.org/{PARENT_DOIS} ↗
            </a>
          </Card>
          <Card>
            <div className="text-[11px] font-bold tracking-[0.18em] text-zinc-500 uppercase">
              Subordination
            </div>
            <p className="mt-2 text-sm leading-relaxed text-zinc-600">
              The Synthetic Corpus Callosum is a <strong>sub-component</strong>{" "}
              of the parent framework, functioning as its operational metaphor
              for the feedback loop between human intent and machine inference.
            </p>
          </Card>
        </div>
      </Section>

      {/* ================= TAXONOMY ================= */}
      <Section
        id="taxonomy"
        eyebrow="§ 6 · Substrate Taxonomy"
        title="Carbon, silicon, and the coupled system"
        tone="dark"
        lede="Table 1 of the parent framework, reproduced. The third column — the coupled system — is not the sum of the first two; it is the architecture that the Synthetic Corpus Callosum specifies."
      >
        <div className="overflow-hidden rounded-xl border border-zinc-800 bg-zinc-900">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[900px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-zinc-700 text-[11px] tracking-[0.14em] text-zinc-400 uppercase">
                  <th className="px-5 py-3.5 font-bold">Taxonomic Attribute</th>
                  <th className="px-5 py-3.5 font-bold text-blue-400">
                    Carbon Modality (Human Mind)
                  </th>
                  <th className="px-5 py-3.5 font-bold text-red-400">
                    Silicon Modality (Inference Accelerator)
                  </th>
                  <th className="px-5 py-3.5 font-bold text-violet-300">
                    Bio-Silicon Synaptism (Coupled System)
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-800">
                {SUBSTRATE_TABLE.map((r) => (
                  <tr key={r.attribute} className="transition hover:bg-zinc-800/50">
                    <td className="px-5 py-4 font-semibold text-zinc-100">
                      {r.attribute}
                    </td>
                    <td className="px-5 py-4 leading-relaxed text-zinc-400">
                      {r.carbon}
                    </td>
                    <td className="px-5 py-4 leading-relaxed text-zinc-400">
                      {r.silicon}
                    </td>
                    <td className="px-5 py-4 leading-relaxed font-medium text-violet-200">
                      {r.coupled}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </Section>

      {/* ================= LIMITATIONS ================= */}
      <Section
        id="limitations"
        eyebrow="§ 7 · Epistemic Status"
        title="Limits, falsifiability, and the research agenda"
        lede="The parent framework is explicit about its own epistemic standing. Reproducing that candour is a requirement of faithful exposition, not an optional courtesy."
      >
        <div className="grid gap-6 lg:grid-cols-2">
          <Card className="border-amber-200 bg-amber-50/40">
            <div className="mb-4 flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-amber-500" />
              <span className="text-[11px] font-bold tracking-[0.18em] text-amber-800 uppercase">
                Stated Limitations
              </span>
            </div>
            <ul className="space-y-3">
              {LIMITS.map((l) => (
                <li
                  key={l}
                  className="flex gap-2.5 text-sm leading-relaxed text-amber-950/90"
                >
                  <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-amber-600" />
                  {l}
                </li>
              ))}
            </ul>
          </Card>

          <Card className="border-emerald-200 bg-emerald-50/40">
            <div className="mb-4 flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              <span className="text-[11px] font-bold tracking-[0.18em] text-emerald-800 uppercase">
                Required Empirical Program
              </span>
            </div>
            <ul className="space-y-3">
              {FUTURE_WORK.map((f) => (
                <li
                  key={f}
                  className="flex gap-2.5 text-sm leading-relaxed text-emerald-950/90"
                >
                  <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-600" />
                  {f}
                </li>
              ))}
            </ul>
          </Card>
        </div>

        <blockquote className="mt-10 border-l-4 border-violet-500 bg-zinc-900 py-8 pr-6 pl-7 text-zinc-100">
          <p className="text-lg leading-relaxed font-light text-zinc-200 md:text-xl">
            “We stand at an evolving interface linking biological reasoning with
            computational matrix synthesis. Neither cognitive modality attains
            its full systemic utility in isolation. When human intentionality and
            automated compute interact in disciplined, reciprocal alignment,
            they establish a collaborative cybernetic system — shifting technical
            inquiry from isolated processing into coupled discovery.”
          </p>
          <footer className="mt-5 font-mono text-xs text-zinc-500">
            — Bio-Silicon Synaptism (Suhaimi, 2026) ·{" "}
            <span className="text-violet-300">{CANONICAL_REF}</span>
          </footer>
        </blockquote>
      </Section>

      {/* ================= FOOTER ================= */}
      <footer className="border-t border-zinc-200 bg-zinc-950 text-zinc-400">
        <div className="mx-auto max-w-6xl px-6 py-14 sm:px-8">
          <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr_1fr]">
            <div>
              <div className="flex items-center gap-2.5">
                <svg viewBox="0 0 40 40" className="h-8 w-8" aria-hidden="true">
                  <rect x="2" y="2" width="36" height="36" rx="7" fill="#27272a" />
                  <circle cx="12" cy="20" r="4.4" fill="#2b6cb0" />
                  <circle cx="28" cy="20" r="4.4" fill="#c53030" />
                  <path
                    d="M16 20 h8"
                    stroke="#a78bfa"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeDasharray="2.6 2.2"
                  />
                </svg>
                <span className="text-sm font-bold text-white">
                  The Synthetic Corpus Callosum
                </span>
              </div>
              <p className="mt-4 max-w-sm text-sm leading-relaxed">
                A sub-component exposition of the Synthetic Corpus Callosum
                engineering metaphor, derived strictly from Section 5 of the
                parent framework.
              </p>
              <p className="mt-5 font-mono text-xs leading-relaxed text-violet-300">
                {CANONICAL_REF}
              </p>
            </div>

            <div>
              <div className="mb-4 text-[11px] font-bold tracking-[0.18em] text-zinc-500 uppercase">
                Parent Theory
              </div>
              <ul className="space-y-2.5 text-sm">
                <li>
                  <a
                    href={`https://doi.org/${PARENT_DOIS}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline decoration-zinc-700 underline-offset-2 transition hover:text-white hover:decoration-violet-400"
                  >
                    {PARENT_TITLE}
                  </a>
                </li>
                <li className="text-zinc-500">{AUTHOR} (2026)</li>
                <li className="font-mono text-xs text-zinc-500">
                  DOI: {PARENT_DOIS}
                </li>
                <li className="font-mono text-xs text-zinc-500">
                  Repository: Zenodo Open Science
                </li>
              </ul>
            </div>

            <div>
              <div className="mb-4 text-[11px] font-bold tracking-[0.18em] text-zinc-500 uppercase">
                Metadata
              </div>
              <dl className="space-y-2 font-mono text-xs">
                <div>
                  <dt className="text-zinc-500">canonical_standard</dt>
                  <dd className="text-violet-300">{CANONICAL_REF}</dd>
                </div>
                <div>
                  <dt className="text-zinc-500">source_section</dt>
                  <dd>§5 — Functional Metaphor</dd>
                </div>
                <div>
                  <dt className="text-zinc-500">figure</dt>
                  <dd>Figure 2 (interactive reconstruction)</dd>
                </div>
                <div>
                  <dt className="text-zinc-500">orcid</dt>
                  <dd>0009-0007-9023-5370</dd>
                </div>
              </dl>
            </div>
          </div>

          <div className="mt-12 flex flex-col gap-4 border-t border-zinc-800 pt-6 sm:flex-row sm:items-center sm:justify-between">
            <p className="font-mono text-xs text-zinc-500">
              REF: 26270x2048rsa1988-H · doi.org/{PARENT_DOIS}
            </p>
            <p className="text-xs text-zinc-600">
              Conceptual framework. Not independently validated; presented for
              scholarly review.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

function Stat({
  label,
  value,
  mono,
}: {
  label: string;
  value: string;
  mono?: boolean;
}) {
  return (
    <div className="rounded-xl border border-zinc-200 bg-white/80 px-4 py-3.5 backdrop-blur">
      <div className="text-[10px] font-bold tracking-[0.16em] text-zinc-400 uppercase">
        {label}
      </div>
      <div
        className={`mt-1 text-[13px] font-semibold break-all text-zinc-900 ${
          mono ? "font-mono" : ""
        }`}
      >
        {value}
      </div>
    </div>
  );
}

function MiniFact({
  label,
  value,
  accent,
}: {
  label: string;
  value: string;
  accent: string;
}) {
  return (
    <div className="rounded-lg border border-zinc-200 bg-white p-3.5">
      <div
        className="text-[10px] font-bold tracking-[0.14em] uppercase"
        style={{ color: accent }}
      >
        {label}
      </div>
      <div className="mt-1 text-xs leading-snug font-medium text-zinc-700">
        {value}
      </div>
    </div>
  );
}
