"use client";

import { motion } from "motion/react";
import s from "./Pipeline.module.css";

const W = 720;
const ROW = 104;
const NODE_H = 44;

/**
 * Renders a project's `pipeline` as a snaking data-flow diagram (SVG on wide
 * screens, an ordered list on narrow ones). A signal packet travels the path.
 */
export function Pipeline({ steps, id }: { steps: string[]; id: string }) {
  const perRow = steps.length <= 4 ? steps.length : Math.ceil(steps.length / 2);
  const rows = Math.ceil(steps.length / perRow);
  const colW = W / perRow;
  const H = rows * ROW;

  const nodes = steps.map((label, i) => {
    const row = Math.floor(i / perRow);
    const col = row % 2 === 0 ? i % perRow : perRow - 1 - (i % perRow);
    return { label, i, cx: col * colW + colW / 2, cy: row * ROW + ROW / 2, w: colW - 30 };
  });

  const d = nodes.map((n, i) => `${i ? "L" : "M"} ${n.cx} ${n.cy}`).join(" ");
  const chevrons = nodes.slice(1).map((n, i) => {
    const a = nodes[i];
    const angle = (Math.atan2(n.cy - a.cy, n.cx - a.cx) * 180) / Math.PI;
    return { x: (a.cx + n.cx) / 2, y: (a.cy + n.cy) / 2, angle };
  });

  return (
    <figure className={s.fig}>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className={s.svg}
        role="img"
        aria-label={`Pipeline: ${steps.join(" → ")}`}
      >
        <motion.path
          d={d}
          fill="none"
          stroke="var(--ink)"
          strokeWidth={1}
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.1, ease: [0.65, 0, 0.35, 1] }}
        />
        <path id={`p-${id}`} d={d} fill="none" stroke="none" />
        {chevrons.map((c, i) => (
          <motion.path
            key={i}
            d="M -4 -5 L 3 0 L -4 5"
            fill="none"
            stroke="var(--ink)"
            strokeWidth={1.2}
            transform={`translate(${c.x} ${c.y}) rotate(${c.angle})`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 + i * 0.1 }}
          />
        ))}
        <circle r={4} fill="var(--signal)" className={s.packet}>
          <animateMotion dur={`${steps.length * 0.9}s`} repeatCount="indefinite" rotate="auto">
            <mpath href={`#p-${id}`} />
          </animateMotion>
        </circle>
        {nodes.map((n) => (
          <motion.g
            key={n.i}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 + n.i * 0.08, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          >
            <rect
              x={n.cx - n.w / 2}
              y={n.cy - NODE_H / 2}
              width={n.w}
              height={NODE_H}
              fill={n.i === steps.length - 1 ? "var(--ink)" : "var(--paper)"}
              stroke="var(--ink)"
              strokeWidth={1}
            />
            <text
              x={n.cx - n.w / 2 + 6}
              y={n.cy - NODE_H / 2 - 6}
              className={s.idx}
            >
              {String(n.i + 1).padStart(2, "0")}
            </text>
            <text
              x={n.cx}
              y={n.cy + 4}
              textAnchor="middle"
              className={s.label}
              fill={n.i === steps.length - 1 ? "var(--paper)" : "var(--ink)"}
            >
              {n.label}
            </text>
          </motion.g>
        ))}
      </svg>

      <ol className={s.list} aria-hidden="true">
        {steps.map((st, i) => (
          <li key={i}>
            <span className="mono muted">{String(i + 1).padStart(2, "0")}</span>
            {st}
          </li>
        ))}
      </ol>
    </figure>
  );
}
