"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring, useTransform } from "motion/react";
import { profile } from "@/content/profile";
import { unit } from "@/lib/math";
import { SectionHead } from "./SectionHead";
import { Reveal } from "./Reveal";
import s from "./TrainingLog.module.css";

const VW = 400;
const VH = 260;
const N = 80;

/** A noisy, decaying "loss" curve — the metaphor for steady learning. */
const curve = Array.from({ length: N }, (_, i) => {
  const t = i / (N - 1);
  const loss = 0.12 + 0.82 * Math.exp(-3.4 * t) + (unit(`n${i}`) - 0.5) * 0.06 * (1 - t * 0.6);
  return { x: 20 + t * (VW - 40), y: 30 + (1 - loss) * (VH - 60) };
});
const pathD = curve.map((p, i) => `${i ? "L" : "M"} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(" ");

const certs = profile.certifications;
const marks = certs.map((c, i) => {
  const idx = Math.round(((i + 1) / (certs.length + 0.4)) * (N - 1));
  return { ...curve[idx], c, i };
});

export function TrainingLog() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.75", "end 0.85"] });
  const progress = useSpring(useTransform(scrollYProgress, [0, 0.7], [0, 1]), {
    stiffness: 90,
    damping: 24,
  });

  return (
    <section id="training-log" ref={ref} className="section" aria-labelledby="log-title">
      <SectionHead
        no="04"
        id="log-title"
        title="Training log"
        note={`${certs.filter((c) => c.done).length} checkpoints saved · 1 running`}
      />

      <div className="grid">
        <div className={s.chartCol}>
          <figure className={s.chart}>
            <svg viewBox={`0 0 ${VW} ${VH}`} role="img" aria-label="A decreasing loss curve with certification checkpoints">
              {[0.25, 0.5, 0.75].map((g) => (
                <line key={g} x1="20" x2={VW - 20} y1={g * VH} y2={g * VH} className={s.gridline} />
              ))}
              <line x1="20" x2="20" y1="10" y2={VH - 20} className={s.axis} />
              <line x1="20" x2={VW - 10} y1={VH - 20} y2={VH - 20} className={s.axis} />
              <path d={pathD} className={s.ghost} />
              <motion.path d={pathD} className={s.loss} style={{ pathLength: progress }} />
              {marks.map((m) => (
                <g key={m.i}>
                  <line x1={m.x} x2={m.x} y1={m.y - 14} y2={VH - 20} className={s.drop} />
                  <rect
                    x={m.x - 4}
                    y={m.y - 4}
                    width="8"
                    height="8"
                    className={m.c.done ? s.ckpt : s.ckptOpen}
                  />
                  <text x={m.x} y={m.y - 20} textAnchor="middle" className={s.ckptLabel}>
                    ckpt-{m.i + 1}
                  </text>
                </g>
              ))}
              <text x="26" y="20" className={s.axisLabel}>
                loss
              </text>
              <text x={VW - 12} y={VH - 6} textAnchor="end" className={s.axisLabel}>
                time →
              </text>
            </svg>
            <figcaption className="mono">
              <span className="signal">Fig. 4</span> — loss going down, one checkpoint at a time.
            </figcaption>
          </figure>
        </div>

        <div className={s.logCol}>
          <Group label="Checkpoints" sub="certifications">
            {certs.map((c, i) => (
              <Reveal as="li" key={c.name} delay={i * 0.05} className={s.entry}>
                <span className={`${s.ep} mono`}>ckpt-{i + 1}</span>
                <span className={s.main}>
                  <span className={s.topic}>{c.name}</span>
                  <span className={`${s.note} serif`}>{c.issuer}</span>
                </span>
                <span className={`${s.status} mono`} data-running={c.done ? undefined : ""}>
                  {c.done ? "saved" : "running"}
                </span>
              </Reveal>
            ))}
          </Group>

          <Group label="Runs" sub="experience">
            {profile.experience.map((e, i) => (
              <Reveal as="li" key={e.role} delay={i * 0.05} className={s.entry}>
                <span className={`${s.ep} mono`}>{e.period}</span>
                <span className={s.main}>
                  <span className={s.topic}>{e.role}</span>
                  <span className={`${s.note} serif`}>{e.org}</span>
                  <span className={s.detail}>{e.note}</span>
                </span>
              </Reveal>
            ))}
          </Group>

          <Group label="Exploring now" sub="open questions">
            {profile.learning.map((l, i) => (
              <Reveal as="li" key={l.topic} delay={i * 0.05} className={s.entry}>
                <span className={`${s.ep} mono`}>ep.{String(i + 1).padStart(2, "0")}</span>
                <span className={s.main}>
                  <span className={s.topic}>{l.topic}</span>
                  <span className={`${s.note} serif`}>{l.note}</span>
                </span>
                <span className={`${s.status} mono`} data-running={l.status === "building" ? "" : undefined}>
                  {l.status}
                </span>
              </Reveal>
            ))}
          </Group>
        </div>
      </div>
    </section>
  );
}

function Group({ label, sub, children }: { label: string; sub: string; children: React.ReactNode }) {
  return (
    <div className={s.group}>
      <h3 className={s.gHead}>
        <span>{label}</span>
        <span className="mono muted">{sub}</span>
      </h3>
      <ol>{children}</ol>
    </div>
  );
}
