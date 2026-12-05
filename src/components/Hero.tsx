"use client";
import { useEffect, useRef, useState } from "react";
import { IconType } from "react-icons";
import {
  FaJava,
  FaPenNib,
  FaEnvelope,
  FaArrowRight,
  FaGithub,
  FaPlay,
} from "react-icons/fa";
import {
  SiNodedotjs,
  SiJavascript,
  SiDotnet,
  SiThreedotjs,
  SiFlutter,
  SiReact,
  SiPython,
  SiMysql,
  SiKotlin,
  SiOpenai,
  SiPinterest,
  SiAdobeillustrator,
  SiFigma,
  SiBlender,
  SiCanva,
  SiGooglegemini,
} from "react-icons/si";
import { me } from "@/data";

export type Mode = "home" | "dev" | "design";
type Ic = { I: IconType; c: string; p: [number, number] };

const DEV: Ic[] = [
  { I: SiNodedotjs, c: "#6cc24a", p: [22, 22] },
  { I: SiJavascript, c: "#f7df1e", p: [34, 18] },
  { I: SiDotnet, c: "#512bd4", p: [9, 33] },
  { I: SiThreedotjs, c: "#ddd", p: [24, 33] },
  { I: SiFlutter, c: "#3ab8f5", p: [34, 36] },
  { I: SiReact, c: "#61dafb", p: [19, 47] },
  { I: FaJava, c: "#e76f00", p: [12, 56] },
  { I: SiPython, c: "#ffd43b", p: [28, 52] },
  { I: SiMysql, c: "#4aa3df", p: [8, 66] },
  { I: SiKotlin, c: "#a97bff", p: [20, 68] },
  { I: SiOpenai, c: "#fff", p: [30, 70] },
];

const DES: Ic[] = [
  { I: SiPinterest, c: "#e60023", p: [57, 14] },
  { I: SiAdobeillustrator, c: "#ff9a00", p: [72, 12] },
  { I: FaGithub, c: "#fff", p: [88, 18] },
  { I: SiFigma, c: "#f24e1e", p: [55, 44] },
  { I: SiBlender, c: "#f5792a", p: [82, 30] },
  { I: FaPenNib, c: "#bba3ff", p: [94, 40] },
  { I: SiCanva, c: "#00c4cc", p: [58, 66] },
  { I: SiGooglegemini, c: "#7aa7ff", p: [90, 66] },
];

const copy = {
  dev: { t: "FULL-STACK DEVELOPMENT SHOWCASE", cx: 25, side: "right" },
  design: { t: "UI/UX DESIGN SHOWCASE", cx: 75, side: "left" },
};

export default function Hero({
  mode,
  setMode,
}: {
  mode: Mode;
  setMode: (m: Mode) => void;
}) {
  const [narrow, setNarrow] = useState(false);
  const [bad, setBad] = useState(false);
  const img = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const rs = () => setNarrow(innerWidth < 800);
    rs();
    addEventListener("resize", rs);
    return () => {
      removeEventListener("resize", rs);
    };
  }, []);

  const move = (e: React.PointerEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - r.left;
    if (img.current) img.current.style.rotate = `${(x / r.width - 0.5) * 4}deg`;
  };

  const cx = mode === "home" || narrow ? (narrow ? 50 : 73) : copy[mode].cx;

  const place = (list: Ic[], cat: "dev" | "design") =>
    list.map((ic, i) => {
      const on = mode === cat;
      const hidden = mode !== "home" && !on;
      // On the home layout the development icons sit behind the intro copy,
      // so keep the right-hand design cluster only.
      const homeHide = mode === "home" && cat === "dev";
      const hide = hidden || homeHide;
      const ring = i % 2;
      const a = (((i / list.length) * 360 + ring * 25) * Math.PI) / 180;
      const left = on
        ? cx + (ring ? 21 : 14) * Math.cos(a)
        : ic.p[0];
      const top = on ? 50 + (ring ? 42 : 28) * Math.sin(a) : ic.p[1];
      return (
        <span
          key={cat + i}
          className="tico"
          aria-hidden="true"
          style={{
            left: `${left}%`,
            top: `${top}%`,
            color: ic.c,
            opacity: hide ? 0 : 1,
            transform: `translate(-50%,-50%) scale(${hide ? 0.3 : 1})`,
          }}
        >
          <ic.I />
        </span>
      );
    });

  return (
    <section
      id="home"
      className={`sec hero ${mode}`}
      onPointerMove={move}
    >
      <svg width="0" height="0" style={{ position: "absolute" }}>
        <filter id="warp">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.012 0.02"
            numOctaves={2}
            result="n"
          />
          <feDisplacementMap
            in="SourceGraphic"
            in2="n"
            scale="0"
            xChannelSelector="R"
            yChannelSelector="G"
          />
        </filter>
      </svg>

      {mode === "home" && (
        <div className="hero-intro">
          <span className="hero-badge">
            <span className="hero-dot" aria-hidden="true" />
            {me.availability}
          </span>
          <ul className="hero-roles" aria-label="Disciplines">
            {me.roles.map((role) => (
              <li key={role}>{role}</li>
            ))}
          </ul>
          <h1>
            Hi, I&apos;m <span>{me.shortName}</span>.
            <br />
            I design &amp; build digital products.
          </h1>
          <p className="hero-summary">{me.summary}</p>
          <div className="hero-cta">
            <a className="btn primary" href="#projects">
              View My Work <FaArrowRight aria-hidden="true" />
            </a>
            <a className="btn ghost" href="#contact">
              Contact Me <FaEnvelope aria-hidden="true" />
            </a>
          </div>
          <ul className="hero-meta">
            <li>
              <b>Based in</b>
              {me.location}
            </li>
            <li>
              <b>Focus</b>
              UI/UX · Front-end · Marketing
            </li>
          </ul>
        </div>
      )}

      {mode !== "home" &&
        [28, 42].map((w) => (
          <i
            key={w}
            className="ring"
            style={{
              left: `${cx}%`,
              width: `${w}%`,
              height: `${w * 2}%`,
              maxHeight: "95%",
            }}
          />
        ))}

      {place(DEV, "dev")}
      {place(DES, "design")}

      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        ref={img}
        className="me"
        style={{ left: `${cx}%` }}
        alt={`${me.name}, ${me.roles.join(" and ")}`}
        src={bad ? "/images/shan-placeholder.svg" : me.photo}
        srcSet={bad ? undefined : me.photoSrcSet}
        sizes="(max-width: 800px) 80vw, 45vw"
        width={1024}
        height={1372}
        loading="eager"
        decoding="async"
        fetchPriority="high"
        onError={() => setBad(true)}
      />

      {mode !== "home" && (
        <h1 className={`hl ${copy[mode].side}`} key={mode}>
          <b>Gimshan:</b>
          {copy[mode].t}
        </h1>
      )}

      {mode === "home" && (
        <>
          <button className="tag l" onClick={() => setMode("dev")}>
            <FaPlay aria-hidden="true" /> Development
          </button>
          <button className="tag r" onClick={() => setMode("design")}>
            Design <FaPlay aria-hidden="true" />
          </button>
        </>
      )}
    </section>
  );
}
