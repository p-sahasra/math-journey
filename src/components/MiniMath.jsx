import { THEME } from "../styles/theme";

// ─── Dice face dot positions (normalized 0–1) ───────────
const DICE = {
  1: [[0.5, 0.5]],
  2: [[0.3, 0.3], [0.7, 0.7]],
  3: [[0.3, 0.3], [0.5, 0.5], [0.7, 0.7]],
  4: [[0.3, 0.3], [0.7, 0.3], [0.3, 0.7], [0.7, 0.7]],
  5: [[0.3, 0.3], [0.7, 0.3], [0.5, 0.5], [0.3, 0.7], [0.7, 0.7]],
  6: [[0.3, 0.25], [0.7, 0.25], [0.3, 0.5], [0.7, 0.5], [0.3, 0.75], [0.7, 0.75]],
};

// ─── Dot Pattern ────────────────────────────────────────
function DotPattern({ count, layout = "grid", color = "#FF6B35", size = 200, groups }) {
  const pad = size * 0.12;
  const inner = size - pad * 2;
  const dotR = Math.min(inner / 14, 14);
  let positions = [];

  if (layout === "dice" && DICE[count]) {
    positions = DICE[count].map(([x, y]) => ({ cx: pad + x * inner, cy: pad + y * inner }));
  } else if (layout === "grouped" && groups) {
    const [g1, g2] = groups;
    const halfW = inner * 0.42;
    const gapX = inner * 0.16;
    const makeSide = (n, offX) => {
      const cols = Math.ceil(Math.sqrt(n));
      const rows = Math.ceil(n / cols);
      const gx = halfW / (cols + 1);
      const gy = inner / (rows + 1);
      return Array.from({ length: n }, (_, i) => ({
        cx: pad + offX + (i % cols + 1) * gx,
        cy: pad + (Math.floor(i / cols) + 1) * gy,
      }));
    };
    positions = [...makeSide(g1, 0), ...makeSide(g2, halfW + gapX)];
  } else if (layout === "random") {
    for (let i = 0; i < count; i++) {
      const angle = (i * 137.508 * Math.PI) / 180;
      const r = Math.sqrt((i + 1) / (count + 1)) * (inner / 2 - dotR);
      positions.push({ cx: size / 2 + r * Math.cos(angle), cy: size / 2 + r * Math.sin(angle) });
    }
  } else {
    const cols = Math.ceil(Math.sqrt(count));
    const rows = Math.ceil(count / cols);
    const gx = inner / (cols + 1);
    const gy = inner / (rows + 1);
    for (let i = 0; i < count; i++) {
      positions.push({ cx: pad + (i % cols + 1) * gx, cy: pad + (Math.floor(i / cols) + 1) * gy });
    }
  }

  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} style={{ display: "block", margin: "0 auto" }}>
      <rect width={size} height={size} fill={color + "0A"} rx={16} />
      {layout === "grouped" && groups && (
        <line x1={size / 2} y1={pad + 10} x2={size / 2} y2={size - pad - 10} stroke={color + "22"} strokeWidth={2} strokeDasharray="4,4" />
      )}
      {positions.map((p, i) => (
        <circle key={i} cx={p.cx} cy={p.cy} r={dotR} fill={color} />
      ))}
    </svg>
  );
}

// ─── Ten Frame ──────────────────────────────────────────
function TenFrame({ filled = 0, color = "#EC407A", size = 240 }) {
  const w = size;
  const h = size * 0.45;
  const pad = 16;
  const cellW = (w - pad * 2) / 5;
  const cellH = (h - pad * 2) / 2;
  const dotR = Math.min(cellW, cellH) * 0.3;

  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} style={{ display: "block", margin: "0 auto" }}>
      <rect width={w} height={h} fill={color + "08"} rx={12} />
      {Array.from({ length: 10 }).map((_, i) => {
        const col = i % 5;
        const row = Math.floor(i / 5);
        const x = pad + col * cellW;
        const y = pad + row * cellH;
        return (
          <g key={i}>
            <rect x={x + 1} y={y + 1} width={cellW - 2} height={cellH - 2} fill="white" stroke={color + "33"} strokeWidth={2} rx={6} />
            {i < filled && <circle cx={x + cellW / 2} cy={y + cellH / 2} r={dotR} fill={color} />}
          </g>
        );
      })}
    </svg>
  );
}

// ─── Hand Visual ────────────────────────────────────────
function HandVisual({ fingersUp = 5, color = "#EC407A", size = 160 }) {
  const fingers = [
    { x: 0.2, baseY: 0.55, tipY: 0.3 },
    { x: 0.35, baseY: 0.5, tipY: 0.15 },
    { x: 0.5, baseY: 0.48, tipY: 0.1 },
    { x: 0.65, baseY: 0.5, tipY: 0.18 },
    { x: 0.8, baseY: 0.55, tipY: 0.32 },
  ];

  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} style={{ display: "block", margin: "0 auto" }}>
      <rect width={size} height={size} fill={color + "08"} rx={16} />
      <rect x={size * 0.2} y={size * 0.55} width={size * 0.6} height={size * 0.35} fill="#FFCCBC" rx={20} stroke="#FFAB91" strokeWidth={2} />
      {fingers.map((f, i) => {
        const isUp = i < fingersUp;
        const fx = f.x * size;
        const fy = isUp ? f.tipY * size : (f.baseY - 0.03) * size;
        const fh = f.baseY * size - fy + 12;
        return (
          <rect key={i} x={fx - 10} y={fy} width={20} height={fh}
            fill={isUp ? "#FFCCBC" : "#FFCCBC66"} rx={10}
            stroke={isUp ? color : color + "44"} strokeWidth={isUp ? 2 : 1} />
        );
      })}
    </svg>
  );
}

// ─── Bundle Visual (tens and ones) ──────────────────────
function BundleVisual({ tens = 0, ones = 0, color = "#26A69A", size = 260 }) {
  const h = 110;
  const pad = 16;
  const stickW = 5;
  const stickH = 50;

  return (
    <svg width={size} height={h} viewBox={`0 0 ${size} ${h}`} style={{ display: "block", margin: "0 auto" }}>
      <rect width={size} height={h} fill={color + "08"} rx={12} />
      {Array.from({ length: tens }).map((_, b) => {
        const bx = pad + b * 50;
        return (
          <g key={`b${b}`}>
            {Array.from({ length: 10 }).map((_, s) => (
              <rect key={s} x={bx + s * (stickW + 0.5)} y={15} width={stickW} height={stickH} fill={color} rx={1.5} />
            ))}
            <rect x={bx - 2} y={32} width={10 * (stickW + 0.5) + 3} height={5} fill={color + "66"} rx={2.5} />
            <text x={bx + 25} y={82} textAnchor="middle" fontSize={12} fill={color} fontWeight={700} fontFamily={THEME.fonts.heading}>10</text>
          </g>
        );
      })}
      {Array.from({ length: ones }).map((_, s) => {
        const ox = pad + tens * 50 + 20 + s * (stickW + 5);
        return <rect key={`o${s}`} x={ox} y={15} width={stickW} height={stickH} fill={color + "88"} rx={1.5} />;
      })}
      <text x={size / 2} y={h - 8} textAnchor="middle" fontSize={14} fontWeight={700} fill={color} fontFamily={THEME.fonts.heading}>
        {tens} ten{tens !== 1 ? "s" : ""} + {ones} one{ones !== 1 ? "s" : ""}
      </text>
    </svg>
  );
}

// ─── Number Line ────────────────────────────────────────
function NumberLineSVG({ max = 20, markers = [], highlights = [], color = "#FFB300", size = 280 }) {
  const h = 80;
  const pad = 28;
  const lineY = 35;
  const lineLen = size - pad * 2;
  const pos = (n) => pad + (n / max) * lineLen;

  return (
    <svg width={size} height={h} viewBox={`0 0 ${size} ${h}`} style={{ display: "block", margin: "0 auto" }}>
      <rect width={size} height={h} fill={color + "08"} rx={10} />
      <line x1={pad} y1={lineY} x2={size - pad} y2={lineY} stroke="#999" strokeWidth={2} />
      {Array.from({ length: max + 1 }).map((_, i) => {
        const x = pos(i);
        const major = i % 5 === 0;
        return (
          <g key={i}>
            <line x1={x} y1={lineY - (major ? 8 : 4)} x2={x} y2={lineY + (major ? 8 : 4)} stroke="#999" strokeWidth={major ? 2 : 1} />
            {major && <text x={x} y={lineY + 22} textAnchor="middle" fontSize={11} fill="#666" fontFamily={THEME.fonts.heading}>{i}</text>}
          </g>
        );
      })}
      {highlights.map((h, i) => (
        <rect key={`hl${i}`} x={pos(h.from)} y={lineY - 12} width={pos(h.to) - pos(h.from)} height={24} fill={color + "33"} rx={4} />
      ))}
      {markers.map((m, i) => (
        <g key={`m${i}`}>
          <circle cx={pos(m.value)} cy={lineY} r={8} fill={m.color || color} />
          {m.label && <text x={pos(m.value)} y={lineY - 14} textAnchor="middle" fontSize={11} fontWeight={700} fill={m.color || color} fontFamily={THEME.fonts.heading}>{m.label}</text>}
        </g>
      ))}
    </svg>
  );
}

// ─── Pattern Strip ──────────────────────────────────────
function PatternStrip({ items = [], blanks = [], color = "#7E57C2", size = 280 }) {
  const h = 64;
  const cellW = Math.min(48, (size - 20) / Math.max(items.length, 1));
  const startX = (size - items.length * cellW) / 2;

  return (
    <svg width={size} height={h} viewBox={`0 0 ${size} ${h}`} style={{ display: "block", margin: "0 auto" }}>
      <rect width={size} height={h} fill={color + "08"} rx={10} />
      {items.map((item, i) => {
        const x = startX + i * cellW;
        const isBlank = blanks.includes(i);
        return (
          <g key={i}>
            {isBlank ? (
              <>
                <rect x={x + 3} y={10} width={cellW - 6} height={cellW - 6} fill="white" stroke={color} strokeWidth={2} strokeDasharray="4,3" rx={8} />
                <text x={x + cellW / 2} y={38} textAnchor="middle" fontSize={20} fill={color} fontWeight={700}>?</text>
              </>
            ) : (
              <text x={x + cellW / 2} y={40} textAnchor="middle" fontSize={28}>{item}</text>
            )}
          </g>
        );
      })}
    </svg>
  );
}

// ─── Emoji Cluster ──────────────────────────────────────
function EmojiCluster({ emoji = "🍎", count = 8, color = "#FF6B35", size = 200 }) {
  const cols = Math.ceil(Math.sqrt(count));
  const rows = Math.ceil(count / cols);
  const cellW = (size - 24) / cols;
  const cellH = (size - 24) / rows;
  const fontSize = Math.min(cellW * 0.65, 28);

  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} style={{ display: "block", margin: "0 auto" }}>
      <rect width={size} height={size} fill={color + "08"} rx={16} />
      {Array.from({ length: count }).map((_, i) => {
        const col = i % cols;
        const row = Math.floor(i / cols);
        return (
          <text key={i} x={12 + col * cellW + cellW / 2} y={12 + row * cellH + cellH / 2 + fontSize * 0.35}
            textAnchor="middle" fontSize={fontSize}>{emoji}</text>
        );
      })}
    </svg>
  );
}

// ─── Estimation Jar ─────────────────────────────────────
function EstimationJar({ count = 20, maxCount = 50, color = "#FFB300", size = 200 }) {
  const jarW = size * 0.55;
  const jarH = size * 0.62;
  const jarX = (size - jarW) / 2;
  const jarY = size * 0.2;
  const neckW = jarW * 0.45;
  const neckX = (size - neckW) / 2;
  const dotR = Math.max(3, Math.min(7, jarW / (Math.sqrt(count) * 2.8)));
  const dots = [];
  for (let i = 0; i < count; i++) {
    const angle = (i * 137.508 * Math.PI) / 180;
    const r = Math.sqrt((i + 1) / (maxCount + 1)) * (jarW / 2 - dotR - 4);
    dots.push({ cx: size / 2 + r * Math.cos(angle), cy: jarY + jarH / 2 + r * Math.sin(angle) * (jarH / jarW) * 0.8 });
  }

  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} style={{ display: "block", margin: "0 auto" }}>
      <rect width={size} height={size} fill={color + "08"} rx={16} />
      <rect x={jarX} y={jarY} width={jarW} height={jarH} fill="white" stroke={color} strokeWidth={2.5} rx={14} />
      <rect x={neckX} y={jarY - 14} width={neckW} height={18} fill="white" stroke={color} strokeWidth={2.5} rx={4} />
      {dots.map((d, i) => <circle key={i} cx={d.cx} cy={d.cy} r={dotR} fill={color} />)}
    </svg>
  );
}

// ─── Shape Canvas ───────────────────────────────────────
function ShapeCanvas({ shapes = [], color = "#66BB6A", size = 200, showSymmetryLine = false }) {
  const renderShape = (shape, i) => {
    const { type, x, y, w = 40, h = 40, fill, rotate = 0, stroke } = shape;
    const transform = rotate ? `rotate(${rotate} ${x} ${y})` : undefined;
    const c = fill || color;
    switch (type) {
      case "triangle":
        return <polygon key={i} points={`${x},${y - h / 2} ${x - w / 2},${y + h / 2} ${x + w / 2},${y + h / 2}`} fill={c} stroke={stroke || "none"} strokeWidth={2} transform={transform} />;
      case "square":
        return <rect key={i} x={x - w / 2} y={y - h / 2} width={w} height={h} fill={c} stroke={stroke || "none"} strokeWidth={2} rx={2} transform={transform} />;
      case "circle":
        return <circle key={i} cx={x} cy={y} r={w / 2} fill={c} stroke={stroke || "none"} strokeWidth={2} />;
      case "rectangle":
        return <rect key={i} x={x - w / 2} y={y - h / 4} width={w} height={h / 2} fill={c} stroke={stroke || "none"} strokeWidth={2} rx={2} transform={transform} />;
      case "hexagon": {
        const pts = Array.from({ length: 6 }).map((_, j) => {
          const a = (j * 60 - 30) * Math.PI / 180;
          return `${x + w / 2 * Math.cos(a)},${y + w / 2 * Math.sin(a)}`;
        }).join(" ");
        return <polygon key={i} points={pts} fill={c} stroke={stroke || "none"} strokeWidth={2} transform={transform} />;
      }
      case "lshape":
        return <path key={i} d={`M${x - w / 2} ${y - h / 2} L${x + w / 4} ${y - h / 2} L${x + w / 4} ${y} L${x + w / 2} ${y} L${x + w / 2} ${y + h / 2} L${x - w / 2} ${y + h / 2} Z`} fill={c} stroke={stroke || "none"} strokeWidth={2} transform={transform} />;
      default: return null;
    }
  };

  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} style={{ display: "block", margin: "0 auto" }}>
      <rect width={size} height={size} fill={color + "08"} rx={16} />
      {shapes.map(renderShape)}
      {showSymmetryLine && (
        <line x1={size / 2} y1={12} x2={size / 2} y2={size - 12} stroke="#E53935" strokeWidth={2} strokeDasharray="6,4" />
      )}
    </svg>
  );
}

// ─── Balance Scale ──────────────────────────────────────
function BalanceScale({ left = [], right = [], color = "#29B6F6", size = 220 }) {
  const lw = left.reduce((s, i) => s + (i.weight || 1), 0);
  const rw = right.reduce((s, i) => s + (i.weight || 1), 0);
  const tilt = Math.max(-12, Math.min(12, (lw - rw) * 3));
  const cx = size / 2;
  const beamY = size * 0.35;
  const baseY = size - 25;

  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} style={{ display: "block", margin: "0 auto" }}>
      <rect width={size} height={size} fill={color + "08"} rx={16} />
      <polygon points={`${cx - 16},${baseY} ${cx + 16},${baseY} ${cx},${beamY + 8}`} fill="#795548" />
      <g transform={`rotate(${tilt} ${cx} ${beamY})`}>
        <line x1={cx - 75} y1={beamY} x2={cx + 75} y2={beamY} stroke="#795548" strokeWidth={4} strokeLinecap="round" />
        <line x1={cx - 65} y1={beamY} x2={cx - 65} y2={beamY + 28} stroke="#8D6E63" strokeWidth={2} />
        <rect x={cx - 90} y={beamY + 28} width={50} height={5} fill="#A1887F" rx={2.5} />
        {left.map((item, i) => (
          <text key={i} x={cx - 80 + i * 18} y={beamY + 24} fontSize={16} textAnchor="middle">{item.emoji || "●"}</text>
        ))}
        <line x1={cx + 65} y1={beamY} x2={cx + 65} y2={beamY + 28} stroke="#8D6E63" strokeWidth={2} />
        <rect x={cx + 40} y={beamY + 28} width={50} height={5} fill="#A1887F" rx={2.5} />
        {right.map((item, i) => (
          <text key={i} x={cx + 50 + i * 18} y={beamY + 24} fontSize={16} textAnchor="middle">{item.emoji || "●"}</text>
        ))}
      </g>
    </svg>
  );
}

// ─── Venn Diagram ───────────────────────────────────────
function VennDiagram({ leftLabel = "A", rightLabel = "B", items = [], color = "#5C6BC0", size = 220 }) {
  const cx = size / 2;
  const r = size * 0.28;
  const offset = r * 0.55;

  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} style={{ display: "block", margin: "0 auto" }}>
      <rect width={size} height={size} fill={color + "08"} rx={16} />
      <circle cx={cx - offset} cy={size / 2} r={r} fill="#EF535033" stroke="#EF5350" strokeWidth={2} />
      <circle cx={cx + offset} cy={size / 2} r={r} fill="#42A5F533" stroke="#42A5F5" strokeWidth={2} />
      <text x={cx - offset - r * 0.35} y={size / 2 - r - 6} textAnchor="middle" fontSize={12} fontWeight={700} fill="#333" fontFamily={THEME.fonts.heading}>{leftLabel}</text>
      <text x={cx + offset + r * 0.35} y={size / 2 - r - 6} textAnchor="middle" fontSize={12} fontWeight={700} fill="#333" fontFamily={THEME.fonts.heading}>{rightLabel}</text>
      {items.map((item, i) => (
        <text key={i} x={item.x * size} y={item.y * size} textAnchor="middle" fontSize={item.size || 16}>{item.text}</text>
      ))}
    </svg>
  );
}

// ─── Number Display (for flash exercises) ───────────────
function NumberDisplay({ value, color = "#FF6B35", size = 200 }) {
  const h = size * 0.55;
  return (
    <svg width={size} height={h} viewBox={`0 0 ${size} ${h}`} style={{ display: "block", margin: "0 auto" }}>
      <rect width={size} height={h} fill={color + "0A"} rx={16} />
      <text x={size / 2} y={h * 0.68} textAnchor="middle" fontSize={h * 0.6} fontWeight={700} fill={color} fontFamily={THEME.fonts.heading}>{value}</text>
    </svg>
  );
}

// ─── Dispatcher ─────────────────────────────────────────
export function MiniMath({ visual, size = 240 }) {
  if (!visual) return null;
  const { type, ...props } = visual;

  switch (type) {
    case "dots": return <DotPattern {...props} size={size} />;
    case "tenFrame": return <TenFrame {...props} size={size} />;
    case "hand": return <HandVisual {...props} size={size} />;
    case "bundles": return <BundleVisual {...props} size={size} />;
    case "numberLine": return <NumberLineSVG {...props} size={size} />;
    case "pattern": return <PatternStrip {...props} size={size} />;
    case "emoji": return <EmojiCluster {...props} size={size} />;
    case "jar": return <EstimationJar {...props} size={size} />;
    case "shapes": return <ShapeCanvas {...props} size={size} />;
    case "balance": return <BalanceScale {...props} size={size} />;
    case "venn": return <VennDiagram {...props} size={size} />;
    case "number": return <NumberDisplay {...props} size={size} />;
    default: return null;
  }
}
