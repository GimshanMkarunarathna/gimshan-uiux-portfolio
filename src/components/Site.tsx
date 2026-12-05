"use client";
import { useEffect, useRef, useState } from "react";
import { FaDownload, FaEnvelope } from "react-icons/fa";
import { me } from "@/data";
import Hero, { Mode } from "./Hero";
import Projects from "./Projects";
import { DesignSection, DevelopmentSection, MarketingSection } from "./Disciplines";
import About from "./About";
import Skills from "./Skills";
import Experience from "./Experience";
import Testimonials from "./Testimonials";
import Game from "./Game";
import Contact from "./Contact";
import BackToTop from "./BackToTop";
import { ThemeToggle } from "./ui";

const LINKS = [
  ["projects", "Work"],
  ["design", "Design"],
  ["development", "Development"],
  ["marketing", "Marketing"],
  ["about", "About"],
  ["contact", "Contact"],
];
const MOBILE_LINKS = [
  ["projects", "Work"],
  ["design", "Design"],
  ["development", "Development"],
  ["marketing", "Marketing"],
  ["about", "About"],
  ["skills", "Skills"],
  ["experience", "Experience"],
  ["contact", "Contact"],
];
const SECTIONS = [
  ["home", "Home"],
  ...LINKS,
  ["skills", "Skills"],
  ["experience", "Experience"],
  ["testimonials", "Testimonials"],
  ["play", "Play"],
];

export default function Site({ resumeReady = false }: { resumeReady?: boolean }) {
  const [mode, setMode] = useState<Mode>("home");
  const [active, setActive] = useState("home");
  const [menu, setMenu] = useState(false);
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [progress, setProgress] = useState(0);
  const burger = useRef<HTMLButtonElement>(null);
  const sheet = useRef<HTMLElement>(null);

  useEffect(() => {
    setTheme(document.documentElement.dataset.theme === "light" ? "light" : "dark");
  }, []);

  useEffect(() => {
    const on = () => {
      let cur = "home";
      SECTIONS.forEach(([id]) => {
        const e = document.getElementById(id);
        if (e && e.getBoundingClientRect().top < innerHeight * 0.4) cur = id;
      });
      setActive(cur);
      const max = document.documentElement.scrollHeight - innerHeight;
      setProgress(max > 0 ? Math.min(1, Math.max(0, scrollY / max)) : 0);
    };
    on();
    addEventListener("scroll", on, { passive: true });
    addEventListener("resize", on);
    const els = document.querySelectorAll(".proj>:not(.bolt),.about>:not(.bolt),.skills>*,.exp>*,.disc>*,.contact>:not(.bolt),.play>*");
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && e.target.classList.add("in")),
      { threshold: 0.15 }
    );
    els.forEach((e, i) => {
      e.classList.add("rv");
      (e as HTMLElement).style.transitionDelay = `${(i % 4) * 0.12}s`;
      io.observe(e);
    });
    return () => {
      removeEventListener("scroll", on);
      removeEventListener("resize", on);
      io.disconnect();
    };
  }, []);

  // Mobile sheet: lock scroll, move focus in, trap Tab, close on Escape/resize.
  useEffect(() => {
    if (!menu) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenu(false);
        burger.current?.focus();
        return;
      }
      if (e.key !== "Tab" || !sheet.current) return;
      const items = sheet.current.querySelectorAll<HTMLElement>('a[href], button:not([disabled])');
      if (!items.length) return;
      const first = items[0],
        last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    const mq = matchMedia("(min-width: 601px)");
    const onWide = () => {
      if (!mq.matches) return;
      (document.activeElement as HTMLElement | null)?.blur();
      setMenu(false);
    };
    addEventListener("keydown", onKey);
    mq.addEventListener("change", onWide);
    sheet.current?.querySelector<HTMLElement>(".mnav-links a")?.focus({ preventScroll: true });
    return () => {
      document.body.style.overflow = prev;
      removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onWide);
    };
  }, [menu]);

  const closeMenu = () => {
    setMenu(false);
    burger.current?.focus({ preventScroll: true });
  };
  const go = (id: string) => {
    setMenu(false);
    if (id === "home") setMode("home");
    (document.activeElement as HTMLElement | null)?.blur();
    document.body.style.overflow = ""; // unlock before the anchor jump
  };
  const toggleTheme = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    document.documentElement.dataset.theme = next;
    document.documentElement.style.colorScheme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {
      /* storage may be unavailable */
    }
  };

  const nav = mode !== "home" && active === "home" ? "projects" : active;
  const resumeHref = resumeReady
    ? me.resume
    : `mailto:${me.email}?subject=${encodeURIComponent("Resume request")}`;
  const resumeLabel = resumeReady ? "Download Resume" : "Request CV";
  const resumeIcon = resumeReady ? <FaDownload /> : <FaEnvelope />;

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <div className="scroll-progress" aria-hidden="true">
        <span style={{ transform: `scaleX(${progress})` }} />
      </div>
      <nav className="nav" aria-label="Primary">
        <a className="logo" href="#home" onClick={() => setMode("home")}>Shan.</a>
        <div className="pill">
          {LINKS.map(([id, l]) => (
            <a
              key={id}
              href={`#${id}`}
              className={nav === id ? "on" : ""}
              aria-current={nav === id ? "location" : undefined}
            >
              {l}
            </a>
          ))}
        </div>
        <div className="nav-actions">
          <a
            className="dl"
            href={resumeHref}
            download={resumeReady ? true : undefined}
            aria-label={resumeLabel}
          >
            {resumeIcon}
            <span>{resumeReady ? <>Download<br />Resume</> : <>Request<br />CV</>}</span>
          </a>
          <ThemeToggle theme={theme} onToggle={toggleTheme} />
          <button
            ref={burger}
            className="burger"
            type="button"
            aria-label={menu ? "Close menu" : "Open menu"}
            aria-expanded={menu}
            aria-controls="mobile-nav"
            onClick={() => setMenu((v) => !v)}
          >
            <span /><span /><span />
          </button>
        </div>
      </nav>

      <div className={`mnav-ov${menu ? " on" : ""}`} onClick={closeMenu} aria-hidden="true" />
      <aside
        id="mobile-nav"
        ref={sheet}
        className={`mnav${menu ? " on" : ""}`}
        role="dialog"
        aria-modal="true"
        aria-label="Site menu"
        aria-hidden={!menu}
      >
        <div className="mnav-top">
          <span className="logo">Shan.</span>
          <div className="mnav-tools">
            <ThemeToggle theme={theme} onToggle={toggleTheme} />
            <button className="mnav-x" type="button" aria-label="Close menu" onClick={closeMenu}>✕</button>
          </div>
        </div>
        <nav className="mnav-links" aria-label="Mobile">
          {MOBILE_LINKS.map(([id, l], i) => (
            <a
              key={id}
              href={`#${id}`}
              className={nav === id ? "on" : ""}
              aria-current={nav === id ? "location" : undefined}
              onClick={() => go(id)}
            >
              <span>{l}</span>
              <small aria-hidden="true">{String(i + 1).padStart(2, "0")}</small>
            </a>
          ))}
        </nav>
        <a
          className="mnav-resume"
          href={resumeHref}
          download={resumeReady ? true : undefined}
          onClick={() => {
            setMenu(false);
            (document.activeElement as HTMLElement | null)?.blur();
          }}
        >
          {resumeIcon}
          <span>{resumeLabel}</span>
        </a>
      </aside>

      <main id="main">
        <Hero mode={mode} setMode={setMode} />
        <Projects mode={mode} />
        <DesignSection />
        <DevelopmentSection />
        <MarketingSection />
        <About />
        <Skills />
        <Experience />
        <Testimonials />
        <Game />
        <Contact />
      </main>

      <footer className="footer">
        <div className="footer-inner">
          <a className="logo" href="#home" onClick={() => setMode("home")}>
            Shan.
          </a>
          <p>
            © {new Date().getFullYear()} {me.name}. Designed &amp; built in{" "}
            {me.location}.
          </p>
          <div className="footer-links">
            <a href={me.github} target="_blank" rel="noreferrer">
              GitHub
            </a>
            <a href={me.linkedin} target="_blank" rel="noreferrer">
              LinkedIn
            </a>
            <a href={`mailto:${me.email}`}>Email</a>
            <a href="#play">Play</a>
            <a href="#home">Back to top ↑</a>
          </div>
        </div>
      </footer>
      <BackToTop />
    </>
  );
}
