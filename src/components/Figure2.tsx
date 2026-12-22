import { useEffect, useMemo, useRef, useState } from "react";

type Side = "evaluative" | "generative" | "conduit";

interface Figure2Props {
  /** Currently highlighted node key, or null. */
  active: Side | null;
  onSelect: (side: Side | null) => void;
  /** Whether the signal animation is running. */
  running: boolean;
  onToggleRunning: () => void;
}

const INK = "#111111";
const BOX_STROKE = "#111111";
const OUTER_FILL = "#ffffff";
const OUTER_STROKE = "#e0e0e0";
const FRAME_FILL = "#fafafa";
const FRAME_STROKE = "#cccccc";
const BODY = "#333333";
const BLUE = "#2b6cb0";
const RED = "#c53030";

/**
 * Figure 2 reconstruction.
 * Geometry is derived from the vector content stream of the source PDF
 * (page 5), expressed in a normalised 0..1000 user-unit space that
 * preserves the original aspect ratio (468 x 110 pt figure frame).
 */
const W = 1000;
const H = 235;

export default function Figure2({
  active,
  onSelect,
  running,
  onToggleRunning,
}: Figure2Props) {
  const [hovered, setHovered] = useState<Side | null>(null);
  const [phase, setPhase] = useState(0);
  const raf = useRef<number | null>(null);

  // Signal animation phase along the conduit.
  useEffect(() => {
    if (!running) {
      if (raf.current) cancelAnimationFrame(raf.current);
      raf.current = null;
      return;
    }
    const t0 = performance.now();
    const tick = (now: number) => {
      setPhase(((now - t0) % 3600) / 3600);
      raf.current = requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);
    return () => {
      if (raf.current) cancelAnimationFrame(raf.current);
    };
  }, [running]);

  const focus = hovered ?? active;

  // Animated dash offsets for the four conduit channels.
  const dashAnim = useMemo(
    () => (speed: number) => ({
      strokeDashoffset: -phase * speed,
    }),
    [],
  );

  const dim = (side: Side) => focus !== null && focus !== side;

  const handleKey = (e: React.KeyboardEvent, side: Side) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      onSelect(active === side ? null : side);
    }
  };

  return (
    <figure className="w-full">
      <div className="relative w-full overflow-hidden rounded-xl border border-zinc-200 bg-white shadow-sm">
        <svg
          viewBox={`0 0 ${W} ${H}`}
          className="block w-full"
          role="img"
          aria-label="Figure 2. Functional schematic of the Synthetic Corpus Callosum metaphor, representing information flow between human evaluative agency and automated synthesis."
        >
          <defs>
            <marker
              id="arrowRight"
              viewBox="0 0 10 10"
              refX="9"
              refY="5"
              markerWidth="5"
              markerHeight="5"
              orient="auto-start-reverse"
            >
              <path d="M 0 0 L 10 5 L 0 10 z" fill={INK} />
            </marker>
            <marker
              id="arrowLeft"
              viewBox="0 0 10 10"
              refX="9"
              refY="5"
              markerWidth="5"
              markerHeight="5"
              orient="auto-start-reverse"
            >
              <path d="M 0 0 L 10 5 L 0 10 z" fill={INK} />
            </marker>
            <linearGradient id="conduitGlow" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor={BLUE} stopOpacity="0" />
              <stop offset="50%" stopColor="#805ad5" stopOpacity="0.9" />
              <stop offset="100%" stopColor={RED} stopOpacity="0" />
            </linearGradient>
            <filter id="softGlow" x="-40%" y="-60%" width="180%" height="220%">
              <feGaussianBlur stdDeviation="3" result="b" />
              <feMerge>
                <feMergeNode in="b" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Outer panel */}
          <rect
            x="14"
            y="14"
            width={W - 28}
            height={H - 28}
            rx="3"
            fill={OUTER_FILL}
            stroke={OUTER_STROKE}
            strokeWidth="1"
          />
          {/* Inner frame */}
          <rect
            x="40"
            y="30"
            width={W - 80}
            height={H - 60}
            rx="3"
            fill={FRAME_FILL}
            stroke={FRAME_STROKE}
            strokeWidth="1"
          />

          {/* Conduit channel lines (drawn behind the boxes) */}
          <g>
            {/* Channel 1: prompt, dashed — runs above the conduit box */}
            <line
              x1="340"
              y1="62"
              x2="670"
              y2="62"
              stroke={INK}
              strokeWidth="1.3"
              strokeDasharray="5 4"
              markerEnd="url(#arrowRight)"
              style={dashAnim(120)}
              opacity={dim("conduit") ? 0.25 : 0.9}
            />
            {/* Channel 2: response, solid — enters the conduit box */}
            <line
              x1="670"
              y1="96"
              x2="414"
              y2="96"
              stroke={INK}
              strokeWidth="2"
              markerEnd="url(#arrowLeft)"
              opacity={dim("conduit") ? 0.25 : 1}
            />
            {/* Channel 3: candidate stream, dashed — below the conduit box */}
            <line
              x1="340"
              y1="152"
              x2="670"
              y2="152"
              stroke={INK}
              strokeWidth="1.3"
              strokeDasharray="5 4"
              markerEnd="url(#arrowRight)"
              style={dashAnim(90)}
              opacity={dim("conduit") ? 0.25 : 0.9}
            />
            {/* Channel 4: validation, solid thin */}
            <line
              x1="670"
              y1="176"
              x2="340"
              y2="176"
              stroke={INK}
              strokeWidth="1"
              markerEnd="url(#arrowLeft)"
              opacity={dim("conduit") ? 0.25 : 0.8}
            />
          </g>

          {/* Travelling signal packet along the conduit */}
          {running && (
            <g opacity={dim("conduit") ? 0.2 : 1}>
              <circle r="5" fill="#805ad5" filter="url(#softGlow)">
                <animateMotion
                  dur="3.6s"
                  repeatCount="indefinite"
                  path="M 340 96 L 414 96"
                />
              </circle>
              <circle r="3.2" fill="#ffffff" opacity="0.95">
                <animateMotion
                  dur="3.6s"
                  repeatCount="indefinite"
                  path="M 670 62 L 340 62"
                />
              </circle>
            </g>
          )}

          {/* ---------- EVALUATIVE MODULE ---------- */}
          <g
            role="button"
            tabIndex={0}
            aria-label="Evaluative Module: Situated Human Operator"
            onClick={() => onSelect(active === "evaluative" ? null : "evaluative")}
            onKeyDown={(e) => handleKey(e, "evaluative")}
            onMouseEnter={() => setHovered("evaluative")}
            onMouseLeave={() => setHovered(null)}
            className="cursor-pointer outline-none"
            opacity={dim("evaluative") ? 0.35 : 1}
            style={{ transition: "opacity 220ms ease" }}
          >
            <rect
              x="60"
              y="42"
              width="280"
              height="152"
              rx="5"
              fill="#ffffff"
              stroke={BOX_STROKE}
              strokeWidth="1.6"
            />
            <rect
              x="60"
              y="42"
              width="280"
              height="4"
              fill={BLUE}
              opacity="0.9"
            />
            <text
              x="200"
              y="72"
              textAnchor="middle"
              fontFamily="Helvetica, Arial, sans-serif"
              fontSize="19"
              fontWeight="700"
              fill={INK}
            >
              EVALUATIVE MODULE
            </text>
            <text
              x="200"
              y="92"
              textAnchor="middle"
              fontFamily="Georgia, 'Times New Roman', serif"
              fontSize="14"
              fontWeight="700"
              fill={BLUE}
            >
              Situated Human Operator
            </text>
            <g
              fontFamily="Georgia, 'Times New Roman', serif"
              fontSize="12.5"
              fill={BODY}
            >
              <text x="86" y="116">
                • Normative Teleology &amp; Goals
              </text>
              <text x="86" y="136">
                • Qualitative Context Evaluation
              </text>
              <text x="86" y="156">
                • Critical Empirical Verification
              </text>
              <text x="86" y="176">
                • Problem Scoping &amp; Ethics
              </text>
            </g>
          </g>

          {/* ---------- GENERATIVE MODULE ---------- */}
          <g
            role="button"
            tabIndex={0}
            aria-label="Generative Module: Inference Accelerator Model"
            onClick={() => onSelect(active === "generative" ? null : "generative")}
            onKeyDown={(e) => handleKey(e, "generative")}
            onMouseEnter={() => setHovered("generative")}
            onMouseLeave={() => setHovered(null)}
            className="cursor-pointer outline-none"
            opacity={dim("generative") ? 0.35 : 1}
            style={{ transition: "opacity 220ms ease" }}
          >
            <rect
              x="660"
              y="42"
              width="280"
              height="152"
              rx="5"
              fill="#ffffff"
              stroke={BOX_STROKE}
              strokeWidth="1.6"
            />
            <rect
              x="660"
              y="42"
              width="280"
              height="4"
              fill={RED}
              opacity="0.9"
            />
            <text
              x="800"
              y="72"
              textAnchor="middle"
              fontFamily="Helvetica, Arial, sans-serif"
              fontSize="19"
              fontWeight="700"
              fill={INK}
            >
              GENERATIVE MODULE
            </text>
            <text
              x="800"
              y="92"
              textAnchor="middle"
              fontFamily="Georgia, 'Times New Roman', serif"
              fontSize="14"
              fontWeight="700"
              fill={RED}
            >
              Inference Accelerator Model
            </text>
            <g
              fontFamily="Georgia, 'Times New Roman', serif"
              fontSize="12.5"
              fill={BODY}
            >
              <text x="686" y="116">
                • High-Dimensional Vector Search
              </text>
              <text x="686" y="136">
                • Syntactic Pattern Traversal
              </text>
              <text x="686" y="156">
                • In-Context Candidate Synthesis
              </text>
              <text x="686" y="176">
                • Scalable Matrix Evaluation
              </text>
            </g>
          </g>

          {/* ---------- COMMUNICATIVE CONDUIT ---------- */}
          <g
            role="button"
            tabIndex={0}
            aria-label="Communicative Conduit: Prompt / Response Feedback Loop"
            onClick={() => onSelect(active === "conduit" ? null : "conduit")}
            onKeyDown={(e) => handleKey(e, "conduit")}
            onMouseEnter={() => setHovered("conduit")}
            onMouseLeave={() => setHovered(null)}
            className="cursor-pointer outline-none"
            opacity={dim("conduit") ? 0.4 : 1}
            style={{ transition: "opacity 220ms ease" }}
          >
            <rect
              x="414"
              y="79"
              width="192"
              height="34"
              rx="4"
              fill={INK}
            />
            <text
              x="510"
              y="101"
              textAnchor="middle"
              fontFamily="Helvetica, Arial, sans-serif"
              fontSize="11.5"
              fontWeight="700"
              fill="#ffffff"
              letterSpacing="0.2"
            >
              COMMUNICATIVE CONDUIT
            </text>
            <rect
              x="430"
              y="124"
              width="160"
              height="18"
              fill="#fafafa"
              opacity="0.92"
            />
            <text
              x="510"
              y="137"
              textAnchor="middle"
              fontFamily="'Courier New', Courier, monospace"
              fontSize="11.5"
              fill={INK}
            >
              Prompt / Response Feedback Loop
            </text>
          </g>
        </svg>
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={onToggleRunning}
          className="inline-flex items-center gap-2 rounded-full border border-zinc-300 bg-white px-3.5 py-1.5 text-xs font-medium text-zinc-700 transition hover:border-zinc-400 hover:bg-zinc-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900/20"
        >
          <span
            className={`h-2 w-2 rounded-full ${
              running ? "animate-pulse bg-emerald-500" : "bg-zinc-300"
            }`}
          />
          {running ? "Signal loop running" : "Signal loop paused"}
        </button>
        <span className="text-xs text-zinc-500">
          {active
            ? `Isolating: ${active.toUpperCase()}`
            : "All three components coupled"}
        </span>
      </div>
      <figcaption className="mt-4 border-l-2 border-zinc-300 pl-4 text-sm leading-relaxed text-zinc-600">
        <span className="font-semibold text-zinc-900">Figure 2.</span> Functional
        schematic of the Synthetic Corpus Callosum metaphor, representing
        information flow between human evaluative agency and automated
        synthesis. Interactive reconstruction — select a module to isolate its
        function within the coupled loop.
      </figcaption>
    </figure>
  );
}
