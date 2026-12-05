"use client";
import { FaBullhorn } from "react-icons/fa";
import { SiFigma, SiFlutter, SiFirebase } from "react-icons/si";
import { Bolt } from "./ui";
import Shatter from "./Shatter";

export default function About() {
  return (
    <section id="about" className="sec about">
      <Bolt cls="b2" src="/images/bolt-crop.png" />
      <div className="abt-l">
        <small>
          Hey, I am <span>Gimshan</span>
        </small>
        <h2>UI/UX designer &amp; front-end developer</h2>
        <p className="sub">
          I design intuitive interfaces, build them in code, and shape the
          content and campaigns around them — one personal brand across three
          disciplines.
        </p>
        <div className="glass bio">
          <b className="q">“</b>
          <p>
            I am Gimshan, a designer-developer hybrid passionate about the point
            where design meets code. With strong foundational skills in UI/UX
            design (using Figma) and front-end development (using React,
            Next.js, Flutter &amp; Firebase), I specialize in translating
            complex ideas into seamless, high-performance digital products — and
            applying a creative marketing lens so those products are seen.
          </p>
          <hr />
          <ul>
            <li>
              <SiFigma color="#f24e1e" /> UI/UX (Figma) Crafting intuitive and
              user-centric interfaces.
            </li>
            <li>
              <SiFlutter color="#3ab8f5" /> Front-end Building responsive web
              and cross-platform mobile experiences.
            </li>
            <li>
              <SiFirebase color="#ffa000" /> Firebase Integrating backend
              services and real-time data.
            </li>
            <li>
              <FaBullhorn color="#ff4d14" /> Digital marketing Content, brand,
              and campaign creativity.
            </li>
          </ul>
          <hr />
          <p className="c">
            Designer @ HackathonHub &amp; AIS Spearheading design for
            high-energy tech events
          </p>
        </div>
      </div>
      <div className="abt-r">
        <Shatter src="/images/shan-suit-1026.webp" ratio={1026 / 1940} />
      </div>
    </section>
  );
}
