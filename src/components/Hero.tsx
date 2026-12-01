"use client";

import { Fragment, useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowDown } from "lucide-react";
import { profile } from "@/content/profile";
import { attentionRow, parseTokens, plainText, tokenId } from "@/lib/math";
import s from "./Hero.module.css";

const tokens = parseTokens(profile.headline);
const sentence = plainText(tokens);

/** A spaced dash ("act —") stays glued to the word before it. */
const isGlue = (t: string) => /^\s+[—–]$/.test(t);

/** Group tokens into words so the line never breaks inside "ret|rieve". */
const words: number[][] = tokens.reduce<number[][]>((acc, t, i) => {
  if (i === 0 || (t.startsWith(" ") && !isGlue(t))) acc.push([i]);
  else acc[acc.length - 1].push(i);
  return acc;
}, []);

type Pt = { x: number; y: number };

export function Hero() {
  const stageRef = useRef<HTMLDivElement>(null);
  const tokRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const [active, setActive] = useState<number | null>(null);
  const [geo, setGeo] = useState<Pt[]>([]);

  const weights = useMemo(() => (active === null ? null : attentionRow(tokens, active)), [active]);

  const measure = useCallback(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const st = stage.getBoundingClientRect();
    setGeo(
      tokRefs.current.map((el) => {
        if (!el) return { x: 0, y: 0 };
        const r = el.getBoundingClientRect();
        return { x: r.left - st.left + r.width / 2, y: r.top - st.top + r.height * 0.12 };
      }),
    );
  }, []);

  useEffect(() => {
    if (active !== null) measure();
  }, [active, measure]);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const ro = new ResizeObserver(() => measure());
    ro.observe(stage);
    return () => ro.disconnect();
  }, [measure]);

  const step = () => setActive((a) => (a === null ? 0 : (a + 1) % tokens.length));

  const arcs =
    active !== null && weights && geo.length === tokens.length
      ? tokens
          .map((_, j) => {
            if (j === active || weights[j] < 0.025) return null;
            const a = geo[active];
            const b = geo[j];
            const dx = Math.abs(b.x - a.x);
            const lift = 28 + Math.min(dx * 0.28, 150) + Math.abs(b.y - a.y) * 0.1;
            const top = Math.min(a.y, b.y) - lift;
            return {
              j,
              w: weights[j],
              d: `M ${a.x} ${a.y} C ${a.x} ${top}, ${b.x} ${top}, ${b.x} ${b.y}`,
            };
          })
          .filter((x): x is { j: number; w: number; d: string } => x !== null)
      : [];

  return (
    <section id="prompt" className={s.hero} aria-labelledby="hero-title">
      <div className={`${s.masthead} grid mono`}>
        <span className={s.mName}>{profile.name}</span>
        <span className={s.mTitle}>{profile.title}</span>
        <span className={s.mLoc}>{profile.location}</span>
        <span className={s.mAvail}>
          <i className={s.pulse} aria-hidden="true" />
          {profile.availability}
        </span>
      </div>

      <div
        ref={stageRef}
        className={s.stage}
        data-inspect={active !== null ? "" : undefined}
        onPointerLeave={(e) => e.pointerType === "mouse" && setActive(null)}
      >
        <svg className={s.arcs} aria-hidden="true">
          <AnimatePresence>
            {arcs.map((arc, k) => (
              <motion.path
                key={`${active}-${arc.j}`}
                d={arc.d}
                fill="none"
                stroke="var(--signal)"
                strokeWidth={0.6 + arc.w * 9}
                strokeLinecap="round"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 0.25 + arc.w * 2.2 }}
                exit={{ opacity: 0, transition: { duration: 0.15 } }}
                transition={{ duration: 0.55, delay: k * 0.015, ease: [0.16, 1, 0.3, 1] }}
              />
            ))}
          </AnimatePresence>
        </svg>

        <h1 id="hero-title" className={s.headline}>
          <span className="sr-only">{sentence}</span>
          <span aria-hidden="true">
            {words.map((idxs, w) => (
              <Fragment key={w}>
              {w > 0 && " "}
              <span className={s.word}>
                {idxs.map((i) => {
                  const t = tokens[i];
                  const state = active === null ? undefined : active === i ? "src" : "tgt";
                  return (
                    <motion.span
                      key={i}
                      ref={(el) => {
                        tokRefs.current[i] = el;
                      }}
                      className={s.tok}
                      data-space={t.startsWith(" ") ? "" : undefined}
                      data-state={state}
                      style={{ "--w": weights ? weights[i] : 0 } as React.CSSProperties}
                      onPointerEnter={() => setActive(i)}
                      initial={{ opacity: 0, y: "0.18em" }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.35 + i * 0.075, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                    >
                      <span className={s.tokText}>
                        {isGlue(t) ? " " : ""}
                        {t.trimStart()}
                      </span>
                      <span className={s.tokId}>{tokenId(t)}</span>
                      <span className={s.tokW}>{weights ? weights[i].toFixed(2) : ""}</span>
                    </motion.span>
                  );
                })}
                {w === words.length - 1 && <span className={s.caret} />}
              </span>
              </Fragment>
            ))}
          </span>
        </h1>
      </div>

      <div className={`${s.caption} mono`}>
        <span>
          <span className="signal">Fig. 0</span> — this sentence as a model sees it: {tokens.length} tokens.{" "}
          <span className={s.hint}>Hover a token to see where it attends.</span>
        </span>
        <button type="button" className={s.stepBtn} onClick={step}>
          {active === null ? "Inspect attention" : `Token ${active + 1}/${tokens.length} — next`} →
        </button>
        <span className={s.disclaim}>Toy weights for illustration — not a trained model.</span>
      </div>

      <div className={`${s.meta} grid`}>
        <p className={`${s.intro} serif`}>{profile.intro}</p>
        <div className={s.col}>
          <p className="mono muted">Currently</p>
          <ul>
            {profile.currently.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
        </div>
        <div className={s.col}>
          <p className="mono muted">Education</p>
          <ul>
            <li>{profile.education.degree}</li>
            <li>{profile.education.school}</li>
            <li className="muted">{profile.education.detail}</li>
          </ul>
        </div>
        <a href="#abstract" className={`${s.cue} mono`}>
          <ArrowDown size={14} strokeWidth={1.5} aria-hidden="true" /> Read the abstract
        </a>
      </div>
    </section>
  );
}
