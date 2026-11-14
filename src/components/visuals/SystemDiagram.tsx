/**
 * Hero visual: an unstructured problem space (left) passes through an
 * engineering core (centre) and resolves into a structured system (right).
 * Pure SVG, decorative only.
 */

const TANGLE_POINTS = [
  [62, 150],
  [142, 178],
  [84, 252],
  [158, 266],
  [56, 342],
  [132, 382],
  [104, 206],
] as const

const TANGLE_EDGES: Array<[number, number]> = [
  [0, 3],
  [1, 2],
  [2, 5],
  [4, 1],
  [6, 5],
  [0, 2],
  [3, 4],
  [6, 3],
]

const MODULES = [
  { y: 140, label: 'INTERFACE', id: 'm-01' },
  { y: 240, label: 'SERVICES', id: 'm-02' },
  { y: 340, label: 'DATA', id: 'm-03' },
]

export function SystemDiagram() {
  return (
    <svg
      viewBox="0 0 520 520"
      aria-hidden="true"
      focusable="false"
      className="h-auto w-full overflow-visible"
      fill="none"
    >
      {/* Frame */}
      <rect x="10.5" y="40.5" width="499" height="439" rx="16" stroke="#41474C" />

      <g fontFamily="IBM Plex Mono, monospace" fontSize="10" letterSpacing="1.4" fill="#858B90">
        <text x="10" y="28">INPUT / PROBLEM</text>
        <text x="510" y="28" textAnchor="end">
          OUTPUT / SYSTEM
        </text>
        <text x="10" y="502">SYS.MAP — 01</text>
        <text x="510" y="502" textAnchor="end">
          REQOIL
        </text>
      </g>

      {/* Problem space: tangled, unordered */}
      <g stroke="#858B90" strokeOpacity="0.45">
        {TANGLE_EDGES.map(([a, b]) => (
          <line
            key={`${a}-${b}`}
            x1={TANGLE_POINTS[a][0]}
            y1={TANGLE_POINTS[a][1]}
            x2={TANGLE_POINTS[b][0]}
            y2={TANGLE_POINTS[b][1]}
          />
        ))}
      </g>
      {TANGLE_POINTS.map(([x, y], i) => (
        <circle
          key={`${x}-${y}`}
          cx={x}
          cy={y}
          r="3.5"
          fill="#282D31"
          stroke="#D9DADC"
          strokeOpacity="0.7"
          className="anim-pulse"
          style={{ animationDelay: `${i * 0.45}s` }}
        />
      ))}

      {/* Convergence into the core */}
      <g stroke="#D9DADC" strokeOpacity="0.55" className="anim-dash">
        <path d="M142 178 C190 178 200 260 230 260" />
        <path d="M158 266 H230" />
        <path d="M132 382 C190 382 200 260 230 260" />
      </g>

      {/* Engineering core */}
      <g>
        <rect x="230.5" y="220.5" width="80" height="80" rx="14" fill="#171A1D" stroke="#D9DADC" />
        <rect x="246.5" y="236.5" width="48" height="48" rx="8" stroke="#41474C" />
        <path d="M270.5 236.5V284.5M246.5 260.5H294.5" stroke="#41474C" />
        <rect x="264" y="254" width="13" height="13" rx="3.5" fill="#FFC93C" />
        <text
          x="270.5"
          y="208"
          textAnchor="middle"
          fontFamily="IBM Plex Mono, monospace"
          fontSize="9"
          letterSpacing="1.4"
          fill="#858B90"
        >
          ENGINEER
        </text>
      </g>

      {/* Structured output: orthogonal routing */}
      <g stroke="#D9DADC" strokeOpacity="0.8">
        <path d="M310.5 260.5H346.5" />
        <path d="M346.5 160.5V360.5" />
        {MODULES.map((m) => (
          <path key={m.id} d={`M346.5 ${m.y + 20.5}H378.5`} />
        ))}
      </g>
      <circle cx="346.5" cy="260.5" r="4.5" fill="#FFC93C" />

      {MODULES.map((m, i) => (
        <g key={m.id}>
          <rect x="378.5" y={m.y + 0.5} width="110" height="40" rx="9" fill="#2E3439" stroke="#D9DADC" strokeOpacity="0.85" />
          <text
            x="390"
            y={m.y + 24}
            fontFamily="IBM Plex Mono, monospace"
            fontSize="9.5"
            letterSpacing="1.2"
            fill="#D9DADC"
          >
            {m.label}
          </text>
          <rect
            x="474"
            y={m.y + 16}
            width="6"
            height="6"
            rx="3"
            fill="#FFC93C"
            className="anim-pulse"
            style={{ animationDelay: `${i * 0.6}s` }}
          />
        </g>
      ))}

      {/* Measurement detail */}
      <g stroke="#41474C">
        <path d="M378.5 410.5H488.5M378.5 404.5V416.5M488.5 404.5V416.5" />
      </g>
      <text
        x="433.5"
        y="432"
        textAnchor="middle"
        fontFamily="IBM Plex Mono, monospace"
        fontSize="9"
        letterSpacing="1.2"
        fill="#858B90"
      >
        PRODUCTION
      </text>
    </svg>
  )
}
