// Deterministik sözde-rastgele üretici: aynı girişte hep aynı çıkışı verir,
// SSR/CSR arasında hidrasyon uyuşmazlığı olmaz.
function pseudoRandom(seed: number) {
  const x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
}

const COLS = 11;
const ROWS = 6;
const WIDTH = 880;
const HEIGHT = 480;
const CELL_W = WIDTH / COLS;
const CELL_H = HEIGHT / ROWS;

type Node = { x: number; y: number; row: number; col: number };

function buildNodes(): Node[] {
  const nodes: Node[] = [];
  for (let row = 0; row < ROWS; row++) {
    for (let col = 0; col < COLS; col++) {
      const i = row * COLS + col;
      const jitterX = (pseudoRandom(i * 2.13) - 0.5) * CELL_W * 0.6;
      const jitterY = (pseudoRandom(i * 3.71 + 1) - 0.5) * CELL_H * 0.6;
      nodes.push({
        x: col * CELL_W + CELL_W / 2 + jitterX,
        y: row * CELL_H + CELL_H / 2 + jitterY,
        row,
        col,
      });
    }
  }
  return nodes;
}

const NODES = buildNodes();

function indexOf(row: number, col: number) {
  return row * COLS + col;
}

type Edge = { from: Node; to: Node; key: string };

function buildEdges(): Edge[] {
  const edges: Edge[] = [];
  NODES.forEach((node) => {
    const i = indexOf(node.row, node.col);
    // sağa bağlantı
    if (node.col < COLS - 1 && pseudoRandom(i * 5.19) > 0.32) {
      const target = NODES[indexOf(node.row, node.col + 1)];
      edges.push({ from: node, to: target, key: `${i}-r` });
    }
    // aşağıya bağlantı
    if (node.row < ROWS - 1 && pseudoRandom(i * 7.77 + 2) > 0.32) {
      const target = NODES[indexOf(node.row + 1, node.col)];
      edges.push({ from: node, to: target, key: `${i}-d` });
    }
    // çapraz bağlantı (seyrek)
    if (
      node.row < ROWS - 1 &&
      node.col < COLS - 1 &&
      pseudoRandom(i * 9.41 + 4) > 0.78
    ) {
      const target = NODES[indexOf(node.row + 1, node.col + 1)];
      edges.push({ from: node, to: target, key: `${i}-dr` });
    }
  });
  return edges;
}

const EDGES = buildEdges();

export default function HeroLattice() {
  return (
    <svg
      viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
      preserveAspectRatio="xMidYMid slice"
      className="absolute inset-0 h-full w-full"
      aria-hidden
    >
      <g stroke="#F6F4EF" strokeOpacity="0.12" strokeWidth="1">
        {EDGES.map((edge) => (
          <line
            key={edge.key}
            x1={edge.from.x}
            y1={edge.from.y}
            x2={edge.to.x}
            y2={edge.to.y}
          />
        ))}
      </g>
      <g>
        {NODES.map((node, i) => {
          const isFeature = i % 5 === 0;
          const isSignal = i % 13 === 0;
          const r = isFeature ? 2.6 : 1.4;
          const fill = isSignal ? "#D9534F" : isFeature ? "#C9743F" : "#F6F4EF";
          const baseOpacity = isFeature ? 0.55 : 0.18;
          return (
            <circle
              key={i}
              cx={node.x}
              cy={node.y}
              r={r}
              fill={fill}
              opacity={baseOpacity}
              className={isFeature ? "lattice-pulse" : undefined}
              style={
                isFeature
                  ? { animationDelay: `${(i * 0.41) % 5}s` }
                  : undefined
              }
            />
          );
        })}
      </g>

      <style>{`
        .lattice-pulse {
          animation: lattice-pulse 4.5s ease-in-out infinite;
        }
        @keyframes lattice-pulse {
          0%, 100% { opacity: 0.35; }
          50% { opacity: 0.9; }
        }
        @media (prefers-reduced-motion: reduce) {
          .lattice-pulse {
            animation: none;
            opacity: 0.5;
          }
        }
      `}</style>
    </svg>
  );
}
