import { profile } from "@/content/profile";
import s from "./Colophon.module.css";

export function Colophon() {
  const year = new Date().getFullYear();
  /* size the wordmark so the full name spans the width, whatever its length */
  const size = `min(${(126 / profile.name.length).toFixed(2)}vw, 19vw)`;
  return (
    <footer className={s.foot}>
      <div className={`${s.cols} grid mono`}>
        <p>
          <span className="muted">Colophon</span>
          <br />
          Set in Archivo, Instrument Serif &amp; JetBrains Mono.
        </p>
        <p>
          <span className="muted">Built with</span>
          <br />
          Next.js, TypeScript, Motion. No trackers.
        </p>
        <p>
          <span className="muted">Location</span>
          <br />
          {profile.location}
        </p>
        <p className={s.right}>
          <a href="#prompt">Back to top ↑</a>
          <br />© {year} {profile.name}
        </p>
      </div>
      <p className={s.word} style={{ fontSize: size }} aria-hidden="true">
        {profile.name}
      </p>
    </footer>
  );
}
