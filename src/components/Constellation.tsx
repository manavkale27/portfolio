import { useEffect, useState } from 'react';

/** Lightweight static SVG celestial star constellation web (zero pointermove DOM mutation). */
const NODES = Array.from({ length: 14 }, (_, i) => ({
  x: 4 + ((i * 37 + 9) % 92),
  y: 5 + ((i * 23 + 7) % 52),
  r: i % 4 === 0 ? 2.1 : 1.3,
}));

export function Constellation() {
  const [dims, setDims] = useState({ w: 1200, h: 720 });

  useEffect(() => {
    const onResize = () => setDims({ w: window.innerWidth, h: Math.floor(window.innerHeight * 0.72) });
    onResize();
    window.addEventListener('resize', onResize, { passive: true });
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const pts = NODES.map((n) => ({ x: (n.x / 100) * dims.w, y: (n.y / 100) * dims.h }));

  return (
    <svg
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-0 z-[1]"
      width={dims.w}
      height={dims.h}
    >
      {pts.slice(0, -1).map((p, i) => (
        <line
          key={`p${i}`}
          x1={p.x}
          y1={p.y}
          x2={pts[i + 1].x}
          y2={pts[i + 1].y}
          stroke="#B0C4DE"
          strokeOpacity="0.08"
          strokeWidth="1"
        />
      ))}
      {pts.map((p, i) => (
        <circle
          key={`n${i}`}
          cx={p.x}
          cy={p.y}
          r={NODES[i].r}
          fill={i % 4 === 0 ? '#FFB703' : '#E6EFF8'}
          fillOpacity={i % 4 === 0 ? 0.6 : 0.55}
        />
      ))}
    </svg>
  );
}
