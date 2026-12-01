"use client";

import { useRef, useState } from "react";
import { ArrowUpRight, CornerDownLeft } from "lucide-react";
import { profile } from "@/content/profile";
import { SectionHead } from "./SectionHead";
import s from "./Query.module.css";

const { links } = profile;

const channels = [
  { key: "email", label: "Email", value: links.email, href: links.email && `mailto:${links.email}` },
  { key: "github", label: "GitHub", value: handle(links.github), href: links.github },
  { key: "linkedin", label: "LinkedIn", value: "in/" + handle(links.linkedin), href: links.linkedin },
  { key: "fiverr", label: "Fiverr", value: handle(links.fiverr), href: links.fiverr },
  { key: "resume", label: "Résumé", value: "PDF", href: links.resume },
].filter((c) => c.href);

function handle(url: string) {
  return url.replace(/\/$/, "").split("/").pop() ?? url;
}

export function Query() {
  const [msg, setMsg] = useState("");
  const ta = useRef<HTMLTextAreaElement>(null);

  const send = (e?: React.FormEvent) => {
    e?.preventDefault();
    const subject = encodeURIComponent("Hello from your portfolio");
    const body = encodeURIComponent(msg.trim());
    window.location.href = `mailto:${links.email}?subject=${subject}${body ? `&body=${body}` : ""}`;
  };

  const onKey = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      send();
    }
  };

  const grow = (el: HTMLTextAreaElement) => {
    el.style.height = "auto";
    el.style.height = `${el.scrollHeight}px`;
  };

  return (
    <section id="query" className={`section ${s.query}`} aria-labelledby="query-title">
      <SectionHead no="05" id="query-title" title="Query" note="Response time ≈ 24h" />

      <div className="grid">
        <p className={`${s.big}`}>
          Building something with agents, retrieval or vision?{" "}
          <span className="serif">Send a prompt.</span>
        </p>

        <form className={s.form} onSubmit={send}>
          <label htmlFor="q" className="mono muted">
            user ›
          </label>
          <textarea
            id="q"
            ref={ta}
            rows={1}
            value={msg}
            onChange={(e) => {
              setMsg(e.target.value);
              grow(e.target);
            }}
            onKeyDown={onKey}
            placeholder="Ask about a project, a collaboration or a role…"
            className={s.input}
          />
          <button type="submit" className={s.run}>
            Run <CornerDownLeft size={14} strokeWidth={1.5} aria-hidden="true" />
          </button>
          <p className={`${s.hint} mono muted`}>Opens your mail client · Shift + Enter for a new line</p>
        </form>

        <div className={s.channels}>
          <p className="mono muted">assistant › other channels</p>
          <ul>
            {channels.map((c, i) => (
              <li key={c.key}>
                <a
                  href={c.href}
                  className={s.channel}
                  {...(c.key === "email" ? {} : { target: "_blank", rel: "noopener noreferrer" })}
                >
                  <span className={`${s.cNo} mono`}>{String(i + 1).padStart(2, "0")}</span>
                  <span className={s.cLabel}>{c.label}</span>
                  <span className={`${s.cValue} mono`}>{c.value}</span>
                  <ArrowUpRight className={s.cArrow} size={22} strokeWidth={1.25} aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
