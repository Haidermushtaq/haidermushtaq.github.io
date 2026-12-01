import { profile } from "@/content/profile";
import { SectionHead } from "./SectionHead";
import { Reveal } from "./Reveal";
import s from "./Abstract.module.css";

const words = [profile.about.lead, ...profile.about.paragraphs].join(" ").split(/\s+/).length;

export function Abstract() {
  const { about, education, photo, initials, name } = profile;
  return (
    <section id="abstract" className="section" aria-labelledby="abstract-title">
      <SectionHead no="01" id="abstract-title" title="Abstract" note={`${words} words · draft v1`} />

      <div className="grid">
        <aside className={s.aside}>
          <Reveal as="figure" className={s.plate}>
            {photo ? (
              <div className={s.photoWrap}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={photo}
                  alt={`Portrait of ${name}`}
                  className={s.photo}
                  width={960}
                  height={1280}
                  loading="lazy"
                  decoding="async"
                />
              </div>
            ) : (
              <div className={s.mono} aria-hidden="true">
                {initials}
              </div>
            )}
            <figcaption className="mono">
              <span className="signal">Fig. 1</span> — {name}
              <span className="muted"> · {profile.location}</span>
            </figcaption>
          </Reveal>

          <dl className={s.meta}>
            <div>
              <dt className="mono muted">Keywords</dt>
              <dd>{about.keywords.join(" · ")}</dd>
            </div>
            <div>
              <dt className="mono muted">Affiliation</dt>
              <dd>
                {education.degree}, {education.school}
              </dd>
            </div>
            <div>
              <dt className="mono muted">Status</dt>
              <dd>{education.detail}</dd>
            </div>
            <div>
              <dt className="mono muted">Coursework</dt>
              <dd>{education.coursework}</dd>
            </div>
          </dl>
        </aside>

        <div className={s.body}>
          <Reveal>
            <p className={`${s.lead} serif`}>{about.lead}</p>
          </Reveal>
          <div className={s.paras}>
            {about.paragraphs.map((p, i) => (
              <Reveal as="p" key={i} delay={i * 0.06}>
                {p}
              </Reveal>
            ))}
          </div>

          <div className={s.principles}>
            <p className="mono muted">Working principles</p>
            <ol>
              {about.principles.map((p, i) => (
                <Reveal as="li" key={i} delay={i * 0.08} className={s.principle}>
                  <span className={`${s.pNo} mono`}>({i + 1})</span>
                  <span>{p}</span>
                </Reveal>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
