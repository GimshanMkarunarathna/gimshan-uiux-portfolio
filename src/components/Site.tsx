"use client";
import { useEffect, useRef, useState } from "react";
import { FaDownload } from "react-icons/fa";
import { me } from "@/data";
import Hero, { Mode } from "./Hero";
import Projects from "./Projects";
import About from "./About";
import Skills from "./Skills";
import Game from "./Game";
import Contact from "./Contact";

const IDS = [["home", "Home"], ["projects", "Projects"], ["about", "About Me"], ["skills", "Skills"], ["play", "Play"], ["contact", "Contact"]];
export default function Site() {
  const [mode, setMode] = useState<Mode>("home");
  const [active, setActive] = useState("home");
  const [menu, setMenu] = useState(false);
  const burger = useRef<HTMLButtonElement>(null);
  const sheet = useRef<HTMLElement>(null);
  useEffect(() => {
    const on = () => {
      let cur = "home";
      IDS.forEach(([id]) => { const e = document.getElementById(id); if (e && e.getBoundingClientRect().top < innerHeight * 0.4) cur = id; });
      setActive(cur);
    };
    on(); addEventListener("scroll", on);
    const els = document.querySelectorAll(".proj>:not(.bolt),.about>:not(.bolt),.skills>*,.contact>:not(.bolt),.play>*");
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && e.target.classList.add("in")), { threshold: 0.15 });
    els.forEach((e, i) => { e.classList.add("rv"); (e as HTMLElement).style.transitionDelay = `${(i % 4) * 0.12}s`; io.observe(e); });
    return () => { removeEventListener("scroll", on); io.disconnect(); };
  }, []);
  // Mobile sheet: lock scroll, move focus in, trap Tab, close on Escape/resize.
  useEffect(() => {
    if (!menu) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") { setMenu(false); burger.current?.focus(); return; }
      if (e.key !== "Tab" || !sheet.current) return;
      const items = sheet.current.querySelectorAll<HTMLElement>('a[href], button:not([disabled])');
      if (!items.length) return;
      const first = items[0], last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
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
  const closeMenu = () => { setMenu(false); burger.current?.focus({ preventScroll: true }); };
  const go = (id: string) => {
    setMenu(false);
    if (id === "home") setMode("home");
    (document.activeElement as HTMLElement | null)?.blur();
    document.body.style.overflow = ""; // unlock before the anchor jump
  };
  const nav = mode !== "home" && active === "home" ? "projects" : active;
  return (<>
    <nav className="nav">
      <a className="logo" href="#home" onClick={() => setMode("home")}>Shan.</a>
      <div className="pill">{IDS.map(([id, l]) => <a key={id} href={`#${id}`} className={nav === id ? "on" : ""} onClick={() => id === "home" && setMode("home")}>{l}</a>)}</div>
      <a className="dl" href={me.resume} download><FaDownload /><span>Download<br />Resume</span></a>
      <button ref={burger} className="burger" type="button" aria-label={menu ? "Close menu" : "Open menu"} aria-expanded={menu} aria-controls="mobile-nav" onClick={() => setMenu((v) => !v)}>
        <span /><span /><span />
      </button>
    </nav>
    <div className={`mnav-ov${menu ? " on" : ""}`} onClick={closeMenu} aria-hidden="true" />
    <aside id="mobile-nav" ref={sheet} className={`mnav${menu ? " on" : ""}`} role="dialog" aria-modal="true" aria-label="Site menu" aria-hidden={!menu}>
      <div className="mnav-top">
        <span className="logo">Shan.</span>
        <button className="mnav-x" type="button" aria-label="Close menu" onClick={closeMenu}>✕</button>
      </div>
      <nav className="mnav-links" aria-label="Mobile">
        {IDS.map(([id, l], i) => (
          <a key={id} href={`#${id}`} className={nav === id ? "on" : ""} aria-current={nav === id ? "location" : undefined} onClick={() => go(id)}>
            <span>{l}</span><small aria-hidden="true">{String(i + 1).padStart(2, "0")}</small>
          </a>
        ))}
      </nav>
      <a className="mnav-resume" href={me.resume} download onClick={() => { setMenu(false); (document.activeElement as HTMLElement | null)?.blur(); }}>
        <FaDownload /><span>Download Resume</span>
      </a>
    </aside>
    <Hero mode={mode} setMode={setMode} />
    <Projects mode={mode} />
    <About />
    <Skills />
    <Game />
    <Contact />
  </>);
}
