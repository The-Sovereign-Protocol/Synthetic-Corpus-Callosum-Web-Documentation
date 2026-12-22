/**
 * Canonical data for "The Synthetic Corpus Callosum".
 * Every technical claim, label, and metric below is derived strictly from
 * Section 5 ("Functional Metaphor: The Synthetic Corpus Callosum") of:
 *
 *   Suhaimi, Faiz bin. (2026). "Bio-Silicon Synaptism: An Ontological Framework
 *   for Human-AI Co-Evolution." Zenodo. DOI: 10.5281/zenodo.25536954
 *   Canonical Standard: REF: 26270x2048rsa1988
 */

export const CANONICAL_REF = "REF: 26270x2048rsa1988-H";

export const PARENT_DOIS = "10.5281/zenodo.25536954";

export const PARENT_TITLE =
  "Bio-Silicon Synaptism: An Ontological Framework for Human-AI Co-Evolution";

export const AUTHOR = "Faiz bin Suhaimi";

export const SOURCE_SECTION = "Section 5 \u00A7 5 \u2014 Functional Metaphor: The Synthetic Corpus Callosum";

/** The two specialized nodes of the metaphor, as labelled in Figure 2. */
export const MODULES = [
  {
    id: "evaluative",
    role: "Human Evaluative Node",
    title: "EVALUATIVE MODULE",
    subtitle: "Situated Human Operator",
    subtitleColor: "#2b6cb0",
    accent: "#2b6cb0",
    duties: [
      "Normative Teleology & Goals",
      "Qualitative Context Evaluation",
      "Critical Empirical Verification",
      "Problem Scoping & Ethics",
    ],
    functionalDescription:
      "Serves as the framing module: defining salience, formulating research questions, identifying ethical constraints, and validating factual integrity.",
    vector:
      "Qualitative teleology, normative intent, contextual depth, validation.",
  },
  {
    id: "generative",
    role: "Artificial Computational Model",
    title: "GENERATIVE MODULE",
    subtitle: "Inference Accelerator Model",
    subtitleColor: "#c53030",
    accent: "#c53030",
    duties: [
      "High-Dimensional Vector Search",
      "Syntactic Pattern Traversal",
      "In-Context Candidate Synthesis",
      "Scalable Matrix Evaluation",
    ],
    functionalDescription:
      "Operates as an associative retrieval module: navigating high-dimensional latent spaces and generating structural variants across extensive contexts.",
    vector:
      "High-dimensional vector space traversal, syntactic candidate synthesis.",
  },
] as const;

export const CONDUIT = {
  title: "COMMUNICATIVE CONDUIT",
  subtitle: "Prompt / Response Feedback Loop",
  role: "Interactive Interface",
  functionalDescription:
    "Represents the communicative conduit: the channel coordinating feedback between human intent and automated retrieval.",
  vector:
    "Pacing, latency matching, and prompt\u2013response feedback loops.",
} as const;

/** Neurobiological grounding for the metaphor (Section 5, paragraph 2). */
export const NEURO_GROUNDING = {
  lead:
    "In mammalian neuroanatomy, the corpus callosum functions as a dense tract facilitating cross-hemispheric communication. Classic split-brain investigations (Sperry, 1968; Gazzaniga, 2000) demonstrated that severing this conduit impairs inter-hemispheric signaling, illustrating that complex multi-modal behaviors rely upon coordinated communicative exchange between specialized structures.",
  citations: [
    {
      key: "Sperry, 1968",
      text: "Sperry, R. W. (1968). Hemisphere deconnection and unity in conscious awareness. American Psychologist, 23(10), 723\u2013733.",
    },
    {
      key: "Gazzaniga, 2000",
      text: "Gazzaniga, M. S. (2000). Cerebral specialization and interhemispheric communication: Does the corpus callosum enable the human condition? Brain, 123(7), 1293\u20131326.",
    },
  ],
  /** The two readings of the metaphor the source explicitly disclaims. */
  caveat:
    "The Synthetic Corpus Callosum is presented as an engineering metaphor \u2014 an organizing device for the operational division of labor \u2014 explicitly without relying on folk-psychological myths regarding lateralized brain hemisphere functions.",
};

/** Table 1 figures from Section 3 that bear directly on the two modules. */
export interface SubstrateRow {
  attribute: string;
  carbon: string;
  silicon: string;
  coupled: string;
}

export const SUBSTRATE_TABLE: SubstrateRow[] = [
  {
    attribute: "Physical Substrate",
    carbon:
      "Lipid membranes, ionic channels, chemical synapses",
    silicon:
      "Silicon FinFET/GAAFET electronic logic gates",
    coupled: "Coupled bi-directional human\u2013machine loop",
  },
  {
    attribute: "Power Profile",
    carbon: "~20 Watts (Metabolic glucose supply)",
    silicon: "~300\u20131,200+ Watts per discrete accelerator module",
    coupled: "Asymmetric coupling (Low-power steering / Scaled matrix compute)",
  },
  {
    attribute: "Transmission Dynamics",
    carbon: "Conduction: 0.5\u2013120 m/s; synaptic delay: ~1\u20135 ms",
    silicon: "Signal velocity: fraction of c across electronic interconnects",
    coupled:
      "Synchronized exchange (Biological cognitive pacing governing session)",
  },
  {
    attribute: "Vulnerability Profile",
    carbon: "Attention fatigue, working memory bottlenecks",
    silicon: "Stochastic hallucinations, context compression limits",
    coupled: "Coordination friction, domain skill atrophy",
  },
  {
    attribute: "Operational Adaptation",
    carbon: "Structural plasticity (LTP/LTD), neurogenesis",
    silicon:
      "Inference KV-cache dynamic updates (Weights fixed: \u0394\u03B8 = 0)",
    coupled:
      "In-Context Scaffolding: Task mental models \u2194 Prompt context",
  },
  {
    attribute: "Primary Role",
    carbon: "Normative framing, goal setting, validation",
    silicon: "High-dimensional syntactic extraction & search",
    coupled: "Distributed Functional Cognitive System",
  },
];

/** Interactive specification table rows \u2014 the technical instrument panel. */
export interface SpecRow {
  parameter: string;
  evaluative: string;
  generative: string;
  conduit: string;
}

export const SPEC_TABLE: SpecRow[] = [
  {
    parameter: "Canonical Reference Token",
    evaluative: "REF: 26270x2048rsa1988-H",
    generative: "REF: 26270x2048rsa1988-H",
    conduit: "REF: 26270x2048rsa1988-H",
  },
  {
    parameter: "Architectural Role",
    evaluative: "Framing / normative authority",
    generative: "Associative retrieval / synthesis",
    conduit: "Channel coordination",
  },
  {
    parameter: "Substrate Modality",
    evaluative: "Carbon (biological)",
    generative: "Silicon (semiconductor)",
    conduit: "Interface (transactional)",
  },
  {
    parameter: "Primary Operation",
    evaluative: "Qualitative teleology & judgment",
    generative: "High-dimensional vector traversal",
    conduit: "Latency-matched feedback exchange",
  },
  {
    parameter: "Contextual Depth",
    evaluative: "Qualitative, situated, normative",
    generative: "Vector-space latent representation",
    conduit: "Framed, transient prompt context",
  },
  {
    parameter: "Output Class",
    evaluative: "Validated decisions & constraints",
    generative: "Structural variants & candidates",
    conduit: "Prompt / response packets",
  },
  {
    parameter: "Power Profile",
    evaluative: "~20 W metabolic budget",
    generative: "~300\u20131,200+ W per accelerator",
    conduit: "Governed by session pacing",
  },
  {
    parameter: "Adaptation Mechanism",
    evaluative: "Structural plasticity (LTP/LTD)",
    generative: "KV-cache updates (\u0394\u03B8 = 0)",
    conduit: "In-context scaffolding",
  },
  {
    parameter: "Vulnerability",
    evaluative: "Attention fatigue; WM bottlenecks",
    generative: "Hallucination; context compression",
    conduit: "Coordination friction; skill atrophy",
  },
  {
    parameter: "Parent Framework",
    evaluative: "Bio-Silicon Synaptism",
    generative: "Bio-Silicon Synaptism",
    conduit: "Bio-Silicon Synaptism",
  },
];

export const LIMITS = [
  "The paper is conceptual. The Hebbian mapping functions as an organizing cybernetic analogy rather than a demonstrated equivalence across biological and semiconductor physics.",
  "The five tenets, and the Synthetic Corpus Callosum with them, have not been subjected to controlled empirical trials.",
  "Human\u2013AI collaboration does not universally guarantee synergistic outcomes; it frequently introduces coordination loss or cognitive complacency.",
];

export const FUTURE_WORK = [
  "Comparative studies across three workflows: unassisted human baselines, passive automated delegation, and synchronous iterative collaboration.",
  "Objective task accuracy as a dependent measure.",
  "Error-detection rates as a dependent measure.",
  "Biological skill retention as a dependent measure.",
];
