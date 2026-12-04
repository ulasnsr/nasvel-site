const ORBITS = [
  { rx: 150, ry: 56, rotate: 0, dur: "9s", color: "#C9743F" },
  { rx: 150, ry: 56, rotate: 60, dur: "12s", color: "#F6F4EF" },
  { rx: 150, ry: 56, rotate: 120, dur: "15s", color: "#C9743F" },
];

function orbitPath(rx: number, ry: number) {
  return `M ${-rx},0 A ${rx},${ry} 0 1,0 ${rx},0 A ${rx},${ry} 0 1,0 ${-rx},0 Z`;
}

export default function AtomOrbitGraphic() {
  return (
    <div className="relative">
      <svg
        viewBox="0 0 400 400"
        className="h-auto w-full"
        role="img"
        aria-label="Nasvel'in atom ve kristal yapı motifinden esinlenen, yörüngelerinde dönen elektronları gösteren dekoratif grafik"
      >
        <defs>
          <radialGradient id="nucleusGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#D9534F" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#D9534F" stopOpacity="0" />
          </radialGradient>
          <filter id="softGlow" x="-100%" y="-100%" width="300%" height="300%">
            <feGaussianBlur stdDeviation="3.2" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <g transform="translate(200,200)">
          {/* kristal yüzey motifi: yavaşça dönen çokgen dış kabuk */}
          <g className="crystal-spin" style={{ transformOrigin: "0 0" }}>
            <polygon
              points="0,-172 149,-86 149,86 0,172 -149,86 -149,-86"
              fill="none"
              stroke="#9AB7C2"
              strokeOpacity="0.16"
              strokeWidth="1"
            />
            <polygon
              points="0,-104 90,-52 90,52 0,104 -90,52 -90,-52"
              fill="none"
              stroke="#9AB7C2"
              strokeOpacity="0.12"
              strokeWidth="1"
            />
          </g>

          {/* nucleus glow + core */}
          <circle r="46" fill="url(#nucleusGlow)" />
          <circle r="9" fill="#D9534F" filter="url(#softGlow)" />

          {ORBITS.map((orbit, i) => (
            <g key={i} transform={`rotate(${orbit.rotate})`}>
              <ellipse
                rx={orbit.rx}
                ry={orbit.ry}
                fill="none"
                stroke="#F6F4EF"
                strokeOpacity="0.22"
                strokeWidth="1"
              />
              <circle r="5" fill={orbit.color} filter="url(#softGlow)">
                <animateMotion
                  path={orbitPath(orbit.rx, orbit.ry)}
                  dur={orbit.dur}
                  repeatCount="indefinite"
                  rotate="auto"
                />
              </circle>
            </g>
          ))}
        </g>
      </svg>

      <style>{`
        .crystal-spin {
          animation: crystal-spin 60s linear infinite;
        }
        @keyframes crystal-spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @media (prefers-reduced-motion: reduce) {
          .crystal-spin {
            animation: none;
          }
        }
      `}</style>
    </div>
  );
}
