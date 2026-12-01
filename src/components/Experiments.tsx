"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, GitBranch, Plus } from "lucide-react";
import { profile, type Project } from "@/content/profile";
import { SectionHead } from "./SectionHead";
import { Pipeline } from "./Pipeline";
import s from "./Experiments.module.css";

const projects: Project[] = profile.projects;

export function Experiments() {
  const [open, setOpen] = useState<string | null>(projects[0]?.id ?? null);

  return (
    <section id="experiments" className="section" aria-labelledby="experiments-title">
      <SectionHead
        no="02"
        id="experiments-title"
        title="Experiments"
        note={`${projects.length} entries · selected work`}
      />

      <div className={`${s.thead} mono muted`} aria-hidden="true">
        <span>No.</span>
        <span>Experiment</span>
        <span>Context</span>
        <span>Year</span>
      </div>

      <ol className={s.list}>
        {projects.map((p, i) => (
          <Row
            key={p.id}
            p={p}
            n={i + 1}
            open={open === p.id}
            onToggle={() => setOpen((o) => (o === p.id ? null : p.id))}
          />
        ))}
      </ol>
    </section>
  );
}

function Row({ p, n, open, onToggle }: { p: Project; n: number; open: boolean; onToggle: () => void }) {
  const panelId = `exp-${p.id}`;
  return (
    <li className={s.row} data-open={open ? "" : undefined}>
      <h3>
        <button
          type="button"
          className={s.head}
          aria-expanded={open}
          aria-controls={panelId}
          onClick={onToggle}
        >
          <span className={`${s.no} mono`}>{String(n).padStart(2, "0")}</span>
          <span className={s.titleWrap}>
            <span className={s.title}>{p.title}</span>
            <span className={s.tagline}>{p.tagline}</span>
          </span>
          <span className={`${s.context} mono`}>{p.context}</span>
          <span className={`${s.year} mono`}>{p.year}</span>
          <span className={s.icon} aria-hidden="true">
            <Plus size={18} strokeWidth={1.25} />
          </span>
        </button>
      </h3>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={panelId}
            role="region"
            aria-label={p.title}
            className={s.panelOuter}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className={s.panel}>
              <div className={s.text}>
                <Block label="Problem">{p.problem}</Block>
                <Block label="Approach">{p.approach}</Block>
                <Block label="Key features">
                  <ul className={s.features}>
                    {p.features.map((f) => (
                      <li key={f}>{f}</li>
                    ))}
                  </ul>
                </Block>
              </div>

              <div className={s.visual}>
                <p className="mono muted">Fig. {n} — system pipeline</p>
                <Pipeline steps={p.pipeline} id={p.id} />

                {p.result && (
                  <div className={s.result}>
                    <span className={s.resultValue}>{p.result.value}</span>
                    <span className="mono muted">{p.result.label}</span>
                  </div>
                )}

                <div className={s.foot}>
                  <ul className={s.stack} aria-label="Technologies">
                    {p.stack.map((t) => (
                      <li key={t} className="mono">
                        {t}
                      </li>
                    ))}
                  </ul>
                  {p.credit && <p className={`${s.credit} serif`}>{p.credit}</p>}
                  {(p.github || p.demo) && (
                    <div className={s.links}>
                      {p.github && (
                        <a href={p.github} target="_blank" rel="noopener noreferrer" className={s.link}>
                          <GitBranch size={15} strokeWidth={1.5} aria-hidden="true" /> Source
                          <ArrowUpRight size={15} strokeWidth={1.5} aria-hidden="true" />
                        </a>
                      )}
                      {p.demo && (
                        <a href={p.demo} target="_blank" rel="noopener noreferrer" className={s.link}>
                          Live demo <ArrowUpRight size={15} strokeWidth={1.5} aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </li>
  );
}

function Block({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className={s.block}>
      <p className="mono muted">{label}</p>
      <div>{children}</div>
    </div>
  );
}
