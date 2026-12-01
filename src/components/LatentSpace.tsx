"use client";

import { useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { profile, type Cluster, type Tech } from "@/content/profile";
import { unit } from "@/lib/math";
import { SectionHead } from "./SectionHead";
import s from "./LatentSpace.module.css";

const CLUSTERS: Record<Cluster, { label: string; x: number; y: number }> = {
  agents: { label: "agents & orchestration", x: -0.5, y: -0.4 },
  llms: { label: "language models", x: 0.22, y: -0.56 },
  retrieval: { label: "retrieval", x: 0.62, y: -0.06 },
  vision: { label: "vision & deep learning", x: 0.42, y: 0.56 },
  languages: { label: "languages", x: -0.02, y: 0.16 },
  product: { label: "product & infra", x: -0.52, y: 0.56 },
};

type Point = Tech & { x: number; y: number; i: number };

/** Hand-placed 2-D "embedding": clusters on anchors, members on a phyllotaxis spiral. */
function layout(stack: Tech[]): Point[] {
  const pts = spiral(stack);
  // relax: push apart labels whose boxes overlap (label runs to the right of its point)
  const w = (p: Point) => 0.05 + p.name.length * 0.017;
  const H = 0.08;
  for (let it = 0; it < 60; it++) {
    let moved = false;
    for (let a = 0; a < pts.length; a++)
      for (let b = a + 1; b < pts.length; b++) {
        const A = pts[a];
        const B = pts[b];
        const overlapX = A.x < B.x + w(B) && B.x < A.x + w(A);
        const dy = B.y - A.y;
        if (overlapX && Math.abs(dy) < H) {
          const push = (H - Math.abs(dy)) / 2 + 0.002;
          const dir = dy >= 0 ? 1 : -1;
          A.y = Math.max(-0.9, Math.min(0.88, A.y - push * dir));
          B.y = Math.max(-0.9, Math.min(0.88, B.y + push * dir));
          moved = true;
        }
      }
    if (!moved) break;
  }
  return pts;
}

function spiral(stack: Tech[]): Point[] {
  const counters: Partial<Record<Cluster, number>> = {};
  return stack.map((t, i) => {
    const k = (counters[t.cluster] = (counters[t.cluster] ?? -1) + 1);
    const a = CLUSTERS[t.cluster];
    const angle = k * 2.399 + unit(t.name) * 0.8;
    const r = k === 0 ? 0 : 0.08 + 0.055 * Math.sqrt(k);
    const clamp = (v: number) => Math.max(-0.9, Math.min(0.82, v));
    return { ...t, i, x: clamp(a.x + Math.cos(angle) * r * 1.3), y: clamp(a.y + Math.sin(angle) * r) };
  });
}

/** Cluster caption sits just above its highest member, centred on the group. */
function labelPos(points: Point[], c: Cluster) {
  const m = points.filter((p) => p.cluster === c);
  const x = m.reduce((a, p) => a + p.x, 0) / m.length;
  const y = Math.min(...m.map((p) => p.y)) - 0.12;
  return { x: Math.max(-0.7, Math.min(0.62, x)), y: Math.max(-0.92, y) };
}

const pct = (v: number) => `${((v + 1) / 2) * 100}%`;

export function LatentSpace() {
  const points = useMemo(() => layout(profile.stack), []);
  const [sel, setSel] = useState(0);
  const readout = useRef<HTMLSpanElement>(null);

  const current = points[sel];
  const neighbors = useMemo(
    () =>
      points
        .filter((p) => p.i !== sel)
        .map((p) => ({ p, d: Math.hypot(p.x - current.x, p.y - current.y) }))
        .sort((a, b) => a.d - b.d)
        .slice(0, 3),
    [points, sel, current],
  );

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - r.left) / r.width) * 2 - 1;
    const y = -(((e.clientY - r.top) / r.height) * 2 - 1);
    if (readout.current)
      readout.current.textContent = `z₀ ${x >= 0 ? "+" : ""}${x.toFixed(2)}  z₁ ${y >= 0 ? "+" : ""}${y.toFixed(2)}`;
  };

  const groups = (Object.keys(CLUSTERS) as Cluster[]).map((c) => ({
    c,
    items: points.filter((p) => p.cluster === c),
  }));

  return (
    <section id="latent-space" className="section" aria-labelledby="latent-title">
      <SectionHead
        no="03"
        id="latent-title"
        title="Latent space"
        note={`${points.length} tools · hand-placed projection`}
      />

      <div className={`${s.wrap} grid`}>
        <div className={s.plotCol}>
          <div className={s.plot} onPointerMove={onMove}>
            <svg className={s.axes} viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
              <line x1="50" y1="0" x2="50" y2="100" />
              <line x1="0" y1="50" x2="100" y2="50" />
              {neighbors.map(({ p }) => (
                <motion.line
                  key={`${sel}-${p.i}`}
                  className={s.edge}
                  x1={((current.x + 1) / 2) * 100}
                  y1={((current.y + 1) / 2) * 100}
                  x2={((p.x + 1) / 2) * 100}
                  y2={((p.y + 1) / 2) * 100}
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                />
              ))}
            </svg>

            {groups.map(({ c }) => (
              <span
                key={c}
                className={`${s.cluster} serif`}
                style={{ left: pct(labelPos(points, c).x), top: pct(labelPos(points, c).y) }}
                aria-hidden="true"
              >
                {CLUSTERS[c].label}
              </span>
            ))}

            {points.map((p) => {
              const near = neighbors.some((n) => n.p.i === p.i);
              return (
                <button
                  key={p.name}
                  type="button"
                  className={s.pt}
                  data-sel={p.i === sel ? "" : undefined}
                  data-near={near ? "" : undefined}
                  data-flip={p.x > 0.5 ? "" : undefined}
                  style={{ left: pct(p.x), top: pct(p.y) }}
                  onClick={() => setSel(p.i)}
                  onPointerEnter={(e) => e.pointerType === "mouse" && setSel(p.i)}
                  aria-pressed={p.i === sel}
                  tabIndex={-1}
                >
                  <i />
                  <span>{p.name}</span>
                </button>
              );
            })}

            <span className={`${s.readout} mono`} ref={readout} aria-hidden="true">
              z₀ +0.00  z₁ +0.00
            </span>
            <span className={`${s.axisX} mono`} aria-hidden="true">
              z₀ →
            </span>
            <span className={`${s.axisY} mono`} aria-hidden="true">
              z₁ ↑
            </span>
          </div>
          <p className={`${s.figcap} mono`}>
            <span className="signal">Fig. 3</span> — my toolkit as a 2-D embedding. Distance ≈ how often these
            tools meet in my work. Placed by hand, not computed.
          </p>
        </div>

        <div className={s.side}>
          <div className={s.detail} aria-live="polite">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.name}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              >
                <p className="mono signal">{CLUSTERS[current.cluster].label}</p>
                <h3 className={s.name}>{current.name}</h3>
                <p className={`${s.use} serif`}>{current.use}</p>
                <p className="mono muted">Nearest neighbours</p>
                <ul className={s.nn}>
                  {neighbors.map(({ p, d }) => (
                    <li key={p.name}>
                      <button type="button" onClick={() => setSel(p.i)}>
                        {p.name}
                      </button>
                      <span className="mono muted">d = {d.toFixed(2)}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className={s.legend}>
            {groups.map(({ c, items }) => (
              <div key={c} className={s.group}>
                <p className="mono muted">{CLUSTERS[c].label}</p>
                <ul>
                  {items.map((p) => (
                    <li key={p.name}>
                      <button
                        type="button"
                        onClick={() => setSel(p.i)}
                        aria-pressed={p.i === sel}
                        className={s.chip}
                      >
                        {p.name}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
