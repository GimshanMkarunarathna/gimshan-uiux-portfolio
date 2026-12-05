"use client";
import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  FaArrowLeft,
  FaArrowRight,
  FaCode,
  FaExternalLinkAlt,
  FaPenNib,
  FaTimes,
} from "react-icons/fa";
import { all, type Project } from "@/data";
import type { Mode } from "./Hero";
import { Bolt } from "./ui";
import { onFilterWork, onOpenWork } from "@/lib/work";

type Filter = "all" | "dev" | "design";

const LABEL: Record<Filter, string> = {
  all: "All work",
  dev: "Development",
  design: "UI/UX Design",
};

export default function Projects({ mode }: { mode: Mode }) {
  const [typeFilter, setTypeFilter] = useState<Filter>("all");
  const [tagFilter, setTagFilter] = useState("All");
  const [openId, setOpenId] = useState<string | null>(null);
  const dialog = useRef<HTMLDivElement>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);
  const lastFocus = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (mode !== "home") {
      setTypeFilter(mode);
      setTagFilter("All");
    }
  }, [mode]);

  // The discipline sections drive this archive through a tiny event bus.
  useEffect(() => {
    const offOpen = onOpenWork((id) => {
      setTypeFilter("all");
      setTagFilter("All");
      setOpenId(id);
    });
    const offFilter = onFilterWork((filter) => {
      setTypeFilter(filter);
      setTagFilter("All");
      setOpenId(null);
      document.getElementById("projects")?.scrollIntoView({ block: "start" });
    });
    return () => {
      offOpen();
      offFilter();
    };
  }, []);

  const tags = useMemo(() => {
    const counts = new Map<string, number>();
    all.forEach((p) => p.tags.forEach((t) => counts.set(t, (counts.get(t) || 0) + 1)));
    return [...counts.entries()]
      .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
      .slice(0, 8)
      .map(([t]) => t);
  }, []);

  const filtered = useMemo(
    () =>
      all.filter(
        (p) =>
          (typeFilter === "all" || p.type === typeFilter) &&
          (tagFilter === "All" || p.tags.includes(tagFilter))
      ),
    [typeFilter, tagFilter]
  );

  const open = openId ? all.find((p) => p.id === openId) || null : null;

  const openProject = (p: Project) => {
    lastFocus.current = document.activeElement as HTMLElement | null;
    setOpenId(p.id);
  };

  const closeModal = useCallback(() => {
    setOpenId(null);
    lastFocus.current?.focus?.();
  }, []);

  // Modal: lock background scroll, move focus in, trap Tab, close on Escape.
  useEffect(() => {
    if (openId === null) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeBtn.current?.focus({ preventScroll: true });

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        closeModal();
        return;
      }
      if (e.key === "Tab" && dialog.current) {
        const items = dialog.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), summary, [tabindex]:not([tabindex="-1"])'
        );
        if (!items.length) return;
        const first = items[0];
        const last = items[items.length - 1];
        if (!dialog.current.contains(document.activeElement)) {
          e.preventDefault();
          first.focus();
        } else if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
        return;
      }
      if ((e.key === "ArrowRight" || e.key === "ArrowLeft") && filtered.length > 1) {
        const i = filtered.findIndex((p) => p.id === openId);
        if (i < 0) return;
        const step = e.key === "ArrowRight" ? 1 : -1;
        setOpenId(filtered[(i + step + filtered.length) % filtered.length].id);
      }
    };

    addEventListener("keydown", onKey);
    return () => {
      removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [openId, filtered, closeModal]);

  const stepProject = (dir: 1 | -1) => {
    if (!open) return;
    const list = filtered.length ? filtered : all;
    const i = list.findIndex((p) => p.id === open.id);
    if (i < 0) return;
    setOpenId(list[(i + dir + list.length) % list.length].id);
  };

  return (
    <section id="projects" className="sec proj">
      <Bolt cls="b1" src="/images/bolt-full.png" />

      <div className="proj-head">
        <span className="eyebrow">SELECTED WORK</span>
        <h2>
          Projects with <span>purpose</span>
        </h2>
        <p className="section-lead">
          Case studies across product design and full-stack development — from
          research and prototypes to shipped interfaces.
        </p>
      </div>

      <div className="proj-controls" role="group" aria-label="Filter projects">
        <div className="tabs">
          {(["all", "dev", "design"] as const).map((t) => (
            <button
              key={t}
              type="button"
              className={typeFilter === t ? "on" : ""}
              aria-pressed={typeFilter === t}
              onClick={() => {
                setTypeFilter(t);
                setTagFilter("All");
                setOpenId(null);
              }}
            >
              {LABEL[t]}
              <small>
                {t === "all" ? all.length : all.filter((p) => p.type === t).length}
              </small>
            </button>
          ))}
        </div>
        <div className="tag-filter" aria-label="Filter by tool">
          <button
            type="button"
            className={tagFilter === "All" ? "on" : ""}
            aria-pressed={tagFilter === "All"}
            onClick={() => setTagFilter("All")}
          >
            All tools
          </button>
          {tags.map((t) => (
            <button
              key={t}
              type="button"
              className={tagFilter === t ? "on" : ""}
              aria-pressed={tagFilter === t}
              onClick={() => {
                setTagFilter(t);
                setOpenId(null);
              }}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      {filtered.length ? (
        <div className="proj-grid">
          {filtered.map((p) => (
            <article key={p.id} className="pcard glass">
              <button
                type="button"
                className="pcard-open"
                aria-haspopup="dialog"
                aria-label={`View ${p.title} case study`}
                onClick={() => openProject(p)}
              />
              <div className="pcard-media">
                {p.images[0] ? (
                  <Image
                    src={p.images[0]}
                    alt={`${p.title} project cover`}
                    fill
                    sizes="(max-width: 800px) 100vw, (max-width: 1100px) 50vw, 33vw"
                    style={{ objectFit: "cover", objectPosition: "top center" }}
                  />
                ) : (
                  <div className="pcard-ph" aria-hidden="true">
                    {p.type === "dev" ? <FaCode /> : <FaPenNib />}
                  </div>
                )}
                <span className="pcard-kind">
                  {p.type === "dev" ? "Development" : "UI/UX Design"}
                </span>
                <span className="pcard-view">
                  View case study <FaArrowRight aria-hidden="true" />
                </span>
              </div>
              <div className="pcard-body">
                <div className="pcard-top">
                  <h3>{p.title}</h3>
                  {p.role && <span>{p.role}</span>}
                </div>
                {p.summary && <p>{p.summary}</p>}
                <ul className="pcard-tags" aria-label={`${p.title} tools`}>
                  {p.tags.slice(0, 4).map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <p className="proj-empty">
          No projects match that combination yet. Try another filter.
        </p>
      )}

      <p className="proj-count" aria-live="polite">
        Showing {filtered.length} of {all.length} projects
      </p>

      {open && (
        <div
          className="pmodal"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) closeModal();
          }}
        >
          <div
            ref={dialog}
            className="pmbox glass"
            role="dialog"
            aria-modal="true"
            aria-labelledby="pm-title"
          >
            <button
              ref={closeBtn}
              type="button"
              className="pm-x"
              onClick={closeModal}
              aria-label="Close project details"
            >
              <FaTimes aria-hidden="true" />
            </button>

            <header className="pm-head">
              <span className="pm-kind">
                {open.type === "dev" ? "Development" : "UI/UX Design"}
              </span>
              <h2 id="pm-title">{open.title}</h2>
              {open.summary && <p>{open.summary}</p>}
              <ul className="pm-meta">
                {open.role && (
                  <li>
                    <b>Role</b>
                    {open.role}
                  </li>
                )}
                <li>
                  <b>Type</b>
                  {open.type === "dev" ? "Product build" : "Product design"}
                </li>
                <li>
                  <b>Tools</b>
                  {open.tags.join(" · ")}
                </li>
              </ul>
            </header>

            {open.video && (
              <video
                className="pm-video"
                src={open.video}
                controls
                playsInline
                preload="metadata"
                poster={open.images[0]}
              />
            )}

            {open.images.length > 0 && (
              <div className="pm-gallery">
                {open.images.map((u) => (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    key={u}
                    src={u}
                    alt={`${open.title} screen`}
                    loading="lazy"
                    decoding="async"
                  />
                ))}
              </div>
            )}

            {open.description && (
              <section className="pm-section">
                <h3>Overview</h3>
                <p>{open.description}</p>
              </section>
            )}

            {open.process && open.process.length > 0 && (
              <section className="pm-section">
                <h3>Design &amp; build process</h3>
                <ol className="pm-process">
                  {open.process.map((s, i) => (
                    <li key={s}>
                      <span aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                      {s}
                    </li>
                  ))}
                </ol>
              </section>
            )}

            {open.links && open.links.length > 0 && (
              <div className="pm-links">
                {open.links.map((l) => (
                  <a key={l.url} href={l.url} target="_blank" rel="noreferrer">
                    {l.label} <FaExternalLinkAlt aria-hidden="true" />
                  </a>
                ))}
              </div>
            )}

            <div className="pm-links">
              <Link href={`/work/${open.id}`} className="pm-full">
                Open full case study <FaArrowRight aria-hidden="true" />
              </Link>
            </div>

            {open.code && (
              <details className="pm-code">
                <summary>View code snippet</summary>
                <pre>{open.code}</pre>
              </details>
            )}

            <footer className="pm-nav">
              <button type="button" onClick={() => stepProject(-1)} aria-label="Previous project">
                <FaArrowLeft aria-hidden="true" /> Previous
              </button>
              <span aria-hidden="true">
                {filtered.findIndex((p) => p.id === open.id) + 1 || 1} /{" "}
                {filtered.length || all.length}
              </span>
              <button type="button" onClick={() => stepProject(1)} aria-label="Next project">
                Next <FaArrowRight aria-hidden="true" />
              </button>
            </footer>
          </div>
        </div>
      )}
    </section>
  );
}
