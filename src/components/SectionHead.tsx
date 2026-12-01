"use client";

import { motion, type Variants } from "motion/react";
import s from "./SectionHead.module.css";

interface Props {
  no: string;
  title: string;
  note?: React.ReactNode;
  id: string;
}

const letter: Variants = {
  hidden: { y: "105%" },
  show: (i: number) => ({
    y: "0%",
    transition: { duration: 0.9, delay: i * 0.025, ease: [0.16, 1, 0.3, 1] },
  }),
};

/**
 * Numbered section header: "§02 Experiments", with a masked letter reveal.
 * The in-view trigger lives on the heading (letters start clipped by their
 * mask, so they can never be "in view" themselves).
 */
export function SectionHead({ no, title, note, id }: Props) {
  const words = title.split(" ");
  return (
    <header className={s.head}>
      <span className={`${s.no} mono`}>§{no}</span>
      <h2 className={s.title} id={id}>
        <span className="sr-only">{title}</span>
        <motion.span
          aria-hidden="true"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
        >
          {words.map((word, w) => {
            const offset = words.slice(0, w).join(" ").length + (w ? 1 : 0);
            return (
              <span key={w} className={s.mask}>
                {Array.from(word).map((ch, i) => (
                  <motion.span key={i} className={s.ch} variants={letter} custom={offset + i}>
                    {ch}
                  </motion.span>
                ))}
                {w < words.length - 1 && " "}
              </span>
            );
          })}
        </motion.span>
      </h2>
      {note && <span className={`${s.note} mono`}>{note}</span>}
    </header>
  );
}
