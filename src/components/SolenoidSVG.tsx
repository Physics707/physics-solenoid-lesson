import { useEffect, useState } from "react";

interface SolenoidSVGProps {
  current: number;
  turns: number;
  showField: boolean;
}

export default function SolenoidSVG({ current, turns, showField }: SolenoidSVGProps) {
  const [animOffset, setAnimOffset] = useState(0);

  useEffect(() => {
    if (current === 0) return;
    const interval = setInterval(() => {
      setAnimOffset((prev) => (prev + (current > 0 ? 2 : -2)) % 40);
    }, 50);
    return () => clearInterval(interval);
  }, [current]);

  const coilSpacing = 280 / Math.max(turns, 1);

  return (
    <svg viewBox="0 0 500 300" className="w-full h-full">
      <defs>
        <linearGradient id="coilGrad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#ff00ff" stopOpacity="0.8" />
          <stop offset="50%" stopColor="#00f5ff" stopOpacity="1" />
          <stop offset="100%" stopColor="#ff00ff" stopOpacity="0.8" />
        </linearGradient>
        <filter id="glow">
          <feGaussianBlur stdDeviation="3" result="coloredBlur" />
          <feMerge>
            <feMergeNode in="coloredBlur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <filter id="glowStrong">
          <feGaussianBlur stdDeviation="5" result="coloredBlur" />
          <feMerge>
            <feMergeNode in="coloredBlur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Core / tube */}
      <rect
        x="100"
        y="115"
        width="300"
        height="70"
        rx="8"
        fill="#111128"
        stroke="#1a1a3e"
        strokeWidth="1"
        opacity="0.7"
      />

      {/* Magnetic field lines inside */}
      {showField && current !== 0 && (
        <>
          {[-20, -10, 0, 10, 20].map((yOff, i) => (
            <line
              key={`inside-${i}`}
              x1="110"
              y1={150 + yOff}
              x2="390"
              y2={150 + yOff}
              stroke="#39ff14"
              strokeWidth="1.5"
              opacity={0.4 + (1 - Math.abs(yOff) / 20) * 0.4}
              strokeDasharray="8 4"
              strokeDashoffset={animOffset}
              filter="url(#glow)"
            />
          ))}
          {/* Arrows inside */}
          {[160, 250, 340].map((x, i) => (
            <polygon
              key={`arrow-in-${i}`}
              points={
                current > 0
                  ? `${x},143 ${x + 8},150 ${x},157`
                  : `${x + 8},143 ${x},150 ${x + 8},157`
              }
              fill="#39ff14"
              opacity="0.7"
              filter="url(#glow)"
            />
          ))}
        </>
      )}

      {/* External field lines */}
      {showField && current !== 0 && (
        <>
          {[30, 50, 70].map((offset, i) => {
            const dir = current > 0 ? 1 : -1;
            return (
              <g key={`ext-${i}`}>
                <path
                  d={`M 400,150 C 430,${150 - offset * dir} 450,${100 - offset * dir * 0.5} 400,${80 - offset * dir * 0.3} L 100,${80 - offset * dir * 0.3} C 50,${100 - offset * dir * 0.5} 70,${150 - offset * dir} 100,150`}
                  fill="none"
                  stroke="#39ff14"
                  strokeWidth="1"
                  opacity={0.3 - i * 0.07}
                  strokeDasharray="6 6"
                  strokeDashoffset={animOffset}
                />
                <path
                  d={`M 400,150 C 430,${150 + offset * dir} 450,${200 + offset * dir * 0.5} 400,${220 + offset * dir * 0.3} L 100,${220 + offset * dir * 0.3} C 50,${200 + offset * dir * 0.5} 70,${150 + offset * dir} 100,150`}
                  fill="none"
                  stroke="#39ff14"
                  strokeWidth="1"
                  opacity={0.3 - i * 0.07}
                  strokeDasharray="6 6"
                  strokeDashoffset={animOffset}
                />
              </g>
            );
          })}
        </>
      )}

      {/* Coil turns */}
      {Array.from({ length: turns }).map((_, i) => {
        const x = 110 + i * coilSpacing + coilSpacing / 2;
        const brightness = current !== 0 ? 1 : 0.5;
        return (
          <g key={`coil-${i}`}>
            <ellipse
              cx={x}
              cy={150}
              rx="8"
              ry="50"
              fill="none"
              stroke="url(#coilGrad)"
              strokeWidth="2.5"
              opacity={brightness}
              filter={current !== 0 ? "url(#glow)" : undefined}
            />
          </g>
        );
      })}

      {/* Current direction arrows on wire */}
      {current !== 0 && turns > 2 && (
        <>
          <text
            x="250"
            y="85"
            textAnchor="middle"
            fill="#ff00ff"
            fontSize="11"
            filter="url(#glow)"
          >
            {current > 0 ? "I →" : "← I"}
          </text>
        </>
      )}

      {/* N and S pole labels */}
      {current !== 0 && (
        <>
          <text
            x={current > 0 ? 415 : 80}
            y={155}
            textAnchor="middle"
            fill="#ff4444"
            fontSize="18"
            fontWeight="bold"
            filter="url(#glow)"
          >
            N
          </text>
          <text
            x={current > 0 ? 80 : 415}
            y={155}
            textAnchor="middle"
            fill="#4488ff"
            fontSize="18"
            fontWeight="bold"
            filter="url(#glow)"
          >
            S
          </text>
        </>
      )}

      {/* Battery / source */}
      <line x1="100" y1="100" x2="100" y2="60" stroke="#00f5ff" strokeWidth="2" opacity="0.5" />
      <line x1="100" y1="60" x2="400" y2="60" stroke="#00f5ff" strokeWidth="2" opacity="0.5" />
      <line x1="400" y1="60" x2="400" y2="100" stroke="#00f5ff" strokeWidth="2" opacity="0.5" />

      <line x1="100" y1="200" x2="100" y2="240" stroke="#00f5ff" strokeWidth="2" opacity="0.5" />
      <line x1="100" y1="240" x2="400" y2="240" stroke="#00f5ff" strokeWidth="2" opacity="0.5" />
      <line x1="400" y1="240" x2="400" y2="200" stroke="#00f5ff" strokeWidth="2" opacity="0.5" />

      {/* Battery symbol */}
      <line x1="240" y1="52" x2="240" y2="68" stroke="#ffff00" strokeWidth="3" />
      <line x1="248" y1="55" x2="248" y2="65" stroke="#ffff00" strokeWidth="1.5" />
      <text x="255" y="48" fill="#ffff00" fontSize="10">+</text>
      <text x="230" y="48" fill="#ffff00" fontSize="10">−</text>

      {/* Current flow indicators */}
      {current !== 0 && (
        <>
          <circle cx="150" cy="60" r="3" fill="#00f5ff" opacity="0.8">
            <animate
              attributeName="cx"
              from={current > 0 ? "110" : "390"}
              to={current > 0 ? "390" : "110"}
              dur="2s"
              repeatCount="indefinite"
            />
          </circle>
          <circle cx="350" cy="240" r="3" fill="#00f5ff" opacity="0.8">
            <animate
              attributeName="cx"
              from={current > 0 ? "390" : "110"}
              to={current > 0 ? "110" : "390"}
              dur="2s"
              repeatCount="indefinite"
            />
          </circle>
        </>
      )}
    </svg>
  );
}
