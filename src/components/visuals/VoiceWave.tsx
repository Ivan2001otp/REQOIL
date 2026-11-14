/**
 * Abstract conversational-system visual: an incoming voice waveform,
 * an agent core, and a structured response path. Decorative only.
 */

// Deterministic bar heights (no randomness → no layout shift / hydration drift).
const BARS = [10, 18, 30, 22, 44, 62, 40, 70, 52, 28, 46, 80, 58, 34, 50, 24, 38, 16, 26, 12]

export function VoiceWave() {
  const barW = 6
  const gap = 6
  const startX = 30
  const midY = 150

  return (
    <svg viewBox="0 0 520 300" aria-hidden="true" focusable="false" className="h-auto w-full" fill="none">
      <g fontFamily="IBM Plex Mono, monospace" fontSize="10" letterSpacing="1.4" fill="#858B90">
        <text x="30" y="40">VOICE IN</text>
        <text x="300" y="40" textAnchor="middle">
          AGENT
        </text>
        <text x="490" y="40" textAnchor="end">
          ACTION
        </text>
      </g>
      <path d="M30 52.5H490" stroke="#41474C" />

      {/* Waveform */}
      {BARS.map((h, i) => (
        <rect
          key={i}
          x={startX + i * (barW + gap)}
          y={midY - h / 2}
          width={barW}
          height={h}
          rx={barW / 2}
          fill={i === 11 ? '#FFC93C' : '#D9DADC'}
          fillOpacity={i === 11 ? 1 : 0.35 + (h / 80) * 0.5}
          className="anim-wave"
          style={{ animationDelay: `${(i % 7) * 0.13}s` }}
        />
      ))}

      {/* Flow into agent */}
      <path d="M270 150.5H256" stroke="#D9DADC" strokeOpacity="0.6" className="anim-dash" />

      {/* Agent core */}
      <circle cx="300.5" cy="150.5" r="30" fill="#171A1D" stroke="#D9DADC" />
      <circle cx="300.5" cy="150.5" r="44" stroke="#41474C" strokeDasharray="2 5" />
      <circle cx="300.5" cy="150.5" r="7" fill="#FFC93C" className="anim-pulse" />

      {/* Structured outputs */}
      <g stroke="#D9DADC" strokeOpacity="0.7">
        <path d="M330.5 150.5H372.5" />
        <path d="M372.5 100.5V200.5" />
        <path d="M372.5 100.5H400.5M372.5 150.5H400.5M372.5 200.5H400.5" />
      </g>
      {[100, 150, 200].map((y, i) => (
        <g key={y}>
          <rect x="400.5" y={y - 13.5} width="90" height="27" rx="7" fill="#2E3439" stroke="#41474C" />
          <rect x="410" y={y - 2} width={i === 1 ? 54 : 40} height="4" rx="2" fill="#D9DADC" fillOpacity="0.5" />
        </g>
      ))}

      <path d="M30 252.5H490" stroke="#41474C" />
      <text x="30" y="276" fontFamily="IBM Plex Mono, monospace" fontSize="10" letterSpacing="1.4" fill="#858B90">
        CONVERSATIONAL AUTOMATION
      </text>
    </svg>
  )
}
