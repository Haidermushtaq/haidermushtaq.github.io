"use client";

import { useEffect, useRef, useState } from "react";
import { sections, type SectionId } from "@/content/sections";
import { profile } from "@/content/profile";
import { ThemeToggle } from "./ThemeToggle";
import s from "./IndexRail.module.css";

/**
 * The site's navigation: a fixed index rail on desktop (like the margin of a
 * lab notebook), a compact index strip on mobile.
 */
export function IndexRail() {
  const [active, setActive] = useState<SectionId>("prompt");
  const progressRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const els = sections
      .map((sec) => document.getElementById(sec.id))
      .filter((el): el is HTMLElement => !!el);

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setActive(e.target.id as SectionId);
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((el) => io.observe(el));

    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const max = document.documentElement.scrollHeight - innerHeight;
        const p = max > 0 ? scrollY / max : 0;
        progressRef.current?.style.setProperty("--p", p.toFixed(4));
      });
    };
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });
    return () => {
      io.disconnect();
      removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  const current = sections.find((x) => x.id === active)!;

  return (
    <nav className={s.rail} aria-label="Sections">
      <a href="#prompt" className={s.mark} aria-label={`${profile.name} — back to top`}>
        {profile.initials}
      </a>

      <ol className={s.list}>
        {sections.map((sec) => (
          <li key={sec.id}>
            <a
              href={`#${sec.id}`}
              className={s.item}
              aria-current={active === sec.id ? "true" : undefined}
            >
              <span className={s.no}>{sec.no}</span>
              <span className={s.label}>{sec.label}</span>
            </a>
          </li>
        ))}
      </ol>

      <p className={s.current} aria-hidden="true">
        <span className={s.currentNo}>§{current.no}</span> {current.label}
      </p>

      <div className={s.progress} ref={progressRef} aria-hidden="true" />
      <ThemeToggle className={s.toggle} />
    </nav>
  );
}
