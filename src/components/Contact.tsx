"use client";

import { useState } from "react";
import { IconType } from "react-icons";
import { QRCodeSVG } from "qrcode.react";
import {
  FaEnvelope,
  FaLinkedin,
  FaGithub,
  FaTiktok,
  FaWhatsapp,
  FaLink,
  FaMobileAlt,
  FaPaperPlane,
  FaRegCopy,
  FaCheck,
} from "react-icons/fa";
import { SiFigma } from "react-icons/si";
import { Bolt } from "./ui";
import { me } from "@/data";

type Errors = Partial<Record<"name" | "email" | "message", string>>;

const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const topics = [
  "Project enquiry",
  "Freelance collaboration",
  "Internship / role",
  "Just saying hi",
];

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    topic: topics[0],
    message: "",
  });
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);
  const [copied, setCopied] = useState(false);

  const links: { I: IconType; n: string; t: string; h: string; external: boolean }[] = [
    { I: FaEnvelope, n: "Email", t: me.email, h: `mailto:${me.email}`, external: false },
    { I: FaLinkedin, n: "LinkedIn", t: me.linkedin.replace("https://www.", ""), h: me.linkedin, external: true },
    { I: FaGithub, n: "GitHub", t: me.github.replace("https://", ""), h: me.github, external: true },
    ...(me.tiktok
      ? [{ I: FaTiktok, n: "TikTok", t: "Creative work", h: me.tiktok, external: true }]
      : []),
    { I: FaWhatsapp, n: "WhatsApp", t: me.phone, h: me.whatsapp, external: true },
    { I: SiFigma, n: "Figma", t: "Go Lanka – UI/UX Design", h: me.figma, external: true },
  ];

  const update = (key: keyof typeof form, value: string) => {
    setForm((f) => ({ ...f, [key]: value }));
    if (key !== "topic") {
      setErrors((e) => ({ ...e, [key]: undefined }));
    }
    setSent(false);
  };

  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const next: Errors = {};
    if (!form.name.trim()) next.name = "Please enter your name.";
    if (!emailRe.test(form.email.trim())) next.email = "Enter a valid email address.";
    if (form.message.trim().length < 10)
      next.message = "Tell me a little more — at least 10 characters.";
    setErrors(next);

    const first = Object.keys(next)[0];
    if (first) {
      document.getElementById(`cf-${first}`)?.focus();
      return;
    }

    const subject = `${form.topic} — ${form.name.trim()}`;
    const body = `Name: ${form.name.trim()}\nEmail: ${form.email.trim()}\n\n${form.message.trim()}`;
    window.location.href = `mailto:${me.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(me.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard may be unavailable */
    }
  };

  return (
    <section id="contact" className="sec contact contact-v2">
      <Bolt cls="b3" src="/images/bolt-crop.png" />

      <div className="contact-intro">
        <small>
          Hey, let&apos;s <span>connect!</span>
        </small>

        <h2 className="glow">Get in Touch</h2>

        <p className="contact-lead">
          Have a product idea, a design problem, or a role in mind? Send a
          message and I&apos;ll get back to you.
        </p>

        <ul className="rows">
          <li>
            <FaEnvelope aria-hidden="true" />
            <a href={`mailto:${me.email}`}>{me.email}</a>
          </li>
          <li>
            <FaLink aria-hidden="true" />
            <a href={me.linkedin} target="_blank" rel="noreferrer">
              {me.linkedin.replace("https://www.", "")}
            </a>
          </li>
          <li>
            <FaMobileAlt aria-hidden="true" />
            <a href={`tel:${me.phone.replace(/\s/g, "")}`}>{me.phone}</a>
          </li>
        </ul>

        <div className="glass cur">
          <span>
            Currently ; <b>Designer @ Hackathon Hub</b>
          </span>
          <span>I apply my design thinking to drive technology innovation</span>

          <a className="hire" href={`mailto:${me.email}`}>
            Hire me <FaEnvelope aria-hidden="true" />
          </a>
        </div>

        <small className="av">
          {me.availability}
          <br />
          Based in {me.location}
        </small>
      </div>

      <div className="glass soc">
        <span className="at" aria-hidden="true">
          @
        </span>

        <ul>
          {links.map(({ I, n, t, h, external }) => (
            <li key={n}>
              <a
                href={h}
                {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
                aria-label={`${n}: ${t}`}
              >
                <I aria-hidden="true" />
                <span>
                  <b>{n}</b>
                  <small>{t}</small>
                </span>
              </a>
            </li>
          ))}
        </ul>

        <div className="qr">
          <QRCodeSVG value={me.site} size={64} bgColor="#fff" />
        </div>
      </div>

      <form className="glass cform" onSubmit={submit} noValidate>
        <div className="cform-head">
          <h3>Start a conversation</h3>
          <p>
            Share a few details and I&apos;ll reply by email. Prefer to write
            directly? Use the copy button below.
          </p>
        </div>

        <div className="cform-grid">
          <div className="field">
            <label htmlFor="cf-name">Name</label>
            <input
              id="cf-name"
              name="name"
              type="text"
              autoComplete="name"
              value={form.name}
              onChange={(e) => update("name", e.target.value)}
              aria-invalid={!!errors.name}
              aria-describedby={errors.name ? "cf-name-error" : undefined}
              placeholder="Your name"
            />
            {errors.name && (
              <span className="err" id="cf-name-error">
                {errors.name}
              </span>
            )}
          </div>

          <div className="field">
            <label htmlFor="cf-email">Email</label>
            <input
              id="cf-email"
              name="email"
              type="email"
              autoComplete="email"
              value={form.email}
              onChange={(e) => update("email", e.target.value)}
              aria-invalid={!!errors.email}
              aria-describedby={errors.email ? "cf-email-error" : undefined}
              placeholder="you@example.com"
            />
            {errors.email && (
              <span className="err" id="cf-email-error">
                {errors.email}
              </span>
            )}
          </div>

          <div className="field">
            <label htmlFor="cf-topic">What is this about?</label>
            <select
              id="cf-topic"
              name="topic"
              value={form.topic}
              onChange={(e) => update("topic", e.target.value)}
            >
              {topics.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </div>

          <div className="field field-full">
            <label htmlFor="cf-message">Message</label>
            <textarea
              id="cf-message"
              name="message"
              rows={5}
              value={form.message}
              onChange={(e) => update("message", e.target.value)}
              aria-invalid={!!errors.message}
              aria-describedby={errors.message ? "cf-message-error" : undefined}
              placeholder="Tell me about the project, the problem, and the outcome you have in mind."
            />
            {errors.message && (
              <span className="err" id="cf-message-error">
                {errors.message}
              </span>
            )}
          </div>
        </div>

        <div className="cform-actions">
          <button className="btn primary" type="submit">
            Send message <FaPaperPlane aria-hidden="true" />
          </button>
          <button type="button" className="copy-email" onClick={copyEmail}>
            {copied ? <FaCheck aria-hidden="true" /> : <FaRegCopy aria-hidden="true" />}
            {copied ? "Email copied" : "Copy email address"}
          </button>
        </div>

        {sent && (
          <p className="form-ok" role="status">
            Your email app should open with the message ready to send. If it
            doesn&apos;t, write to <a href={`mailto:${me.email}`}>{me.email}</a>.
          </p>
        )}

        <p className="form-note">
          This form opens your email app — messages are not stored on the site.
        </p>
      </form>
    </section>
  );
}
