import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FaArrowLeft, FaArrowRight, FaExternalLinkAlt, FaFigma, FaPlay } from "react-icons/fa";
import { all, me, type Project } from "@/data";
import { Bolt } from "@/components/ui";

type Params = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return all.map((p) => ({ slug: p.id }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const p = all.find((x) => x.id === slug);
  if (!p) return {};
  const img = p.images[0] || "/og-image.jpg";
  const desc = p.summary || p.description || `Case study: ${p.title}`;
  return {
    title: `${p.title} — Case Study`,
    description: desc,
    alternates: { canonical: `/work/${p.id}` },
    openGraph: {
      type: "article",
      title: `${p.title} — Case Study`,
      description: desc,
      images: [img],
      url: `${me.site}/work/${p.id}`,
      authors: [me.name],
    },
    twitter: { card: "summary_large_image", title: `${p.title} — Case Study`, description: desc, images: [img] },
  };
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="work-sec">
      <h2>{title}</h2>
      {children}
    </section>
  );
}

function Shot({ src, caption, alt }: { src: string; caption?: string; alt: string }) {
  return (
    <figure className="work-shot">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt={alt} loading="lazy" decoding="async" />
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}

const jsonLd = (p: Project) => ({
  "@context": "https://schema.org",
  "@type": p.type === "dev" ? "SoftwareApplication" : "CreativeWork",
  name: p.title,
  description: p.summary || p.description || "",
  author: { "@type": "Person", name: me.name },
  image: p.images[0] ? `${me.site}${p.images[0]}` : undefined,
  url: `${me.site}/work/${p.id}`,
  keywords: p.tags.join(", "),
  ...(p.caseStudy?.outcome ? { additionalProperty: { name: "Outcome", value: p.caseStudy.outcome } } : {}),
});

export default async function WorkPage({ params }: Params) {
  const { slug } = await params;
  const p = all.find((x) => x.id === slug);
  if (!p) notFound();

  const i = all.findIndex((x) => x.id === p.id);
  const prev = all[(i - 1 + all.length) % all.length];
  const next = all[(i + 1) % all.length];
  const cs = p.caseStudy ?? {};
  const kind = p.type === "dev" ? "Front-End Development" : "UI/UX Design";
  const external = (p.links ?? []).filter((l) => l.url && !l.url.startsWith("/"));

  return (
    <main id="main" className="work">
      <Bolt cls="b1" src="/images/bolt-full.png" />

      <header className="work-head">
        <Link className="work-back" href={p.type === "dev" ? "/#development" : "/#design"}>
          <FaArrowLeft aria-hidden="true" /> Back to {kind}
        </Link>
        <span className="eyebrow">{kind.toUpperCase()} · CASE STUDY</span>
        <h1>{p.title}</h1>
        {p.summary && <p className="work-lead">{p.summary}</p>}
        <ul className="pm-meta work-meta">
          <li><b>Role</b>{p.role || "—"}</li>
          {p.year && <li><b>Year</b>{p.year}</li>}
          <li><b>Tools</b>{p.tags.join(" · ")}</li>
        </ul>

        <div className="pm-links work-links">
          {cs.prototype && (
            <a className="btn primary" href={cs.prototype.url} target="_blank" rel="noreferrer">
              <FaFigma aria-hidden="true" /> {cs.prototype.label || "View prototype"}
            </a>
          )}
          {p.video && (
            <a className="btn ghost" href={p.video} target="_blank" rel="noreferrer">
              <FaPlay aria-hidden="true" /> Motion walkthrough
            </a>
          )}
          {external.map((l) => (
            <a key={l.url} className="btn ghost" href={l.url} target="_blank" rel="noreferrer">
              {l.label} <FaExternalLinkAlt aria-hidden="true" />
            </a>
          ))}        </div>
      </header>

      {p.images[0] && (
        <div className="work-cover">
          <Image src={p.images[0]} alt={`${p.title} cover`} fill sizes="(max-width:1000px) 100vw, 1100px" style={{ objectFit: "cover", objectPosition: "top center" }} priority />
        </div>
      )}

      {/* Brief / challenge */}
      {(p.description || cs.context) && (
        <Section title="Project overview">
          {p.description && <p>{p.description}</p>}
          {cs.context && <p>{cs.context}</p>}
        </Section>
      )}

      {/* Problem — only shown when a verified statement exists */}
      {cs.problem ? (
        <Section title="The problem">
          <p>{cs.problem}</p>
        </Section>
      ) : (
        <Section title="The problem">
          <p className="work-missing">
            A formal problem statement hasn&apos;t been added to this project yet. Nothing is invented here.
          </p>
        </Section>
      )}

      {cs.users && cs.users.length > 0 && (
        <Section title="Target users">
          <ul className="work-list">
            {cs.users.map((u) => <li key={u}>{u}</li>)}
          </ul>
        </Section>
      )}

      {cs.research && cs.research.length > 0 && (
        <Section title="Research &amp; insights">
          <p className="work-note">Only sourced findings are listed; no fabricated feedback.</p>
          <ul className="work-list">
            {cs.research.map((r) => <li key={r}>{r}</li>)}
          </ul>
        </Section>
      )}

      {p.process && p.process.length > 0 && (
        <Section title="Research &amp; design process">
          <ol className="pm-process work-process">
            {p.process.map((s, idx) => (
              <li key={s}><span aria-hidden="true">{String(idx + 1).padStart(2, "0")}</span>{s}</li>
            ))}
          </ol>
        </Section>
      )}

      {cs.wireframes && cs.wireframes.length > 0 && (
        <Section title="Wireframes">
          <div className="work-gallery">
            {cs.wireframes.map((w, idx) => <Shot key={w.src + idx} src={w.src} caption={w.caption} alt={`${p.title} wireframe ${idx + 1}`} />)}
          </div>
        </Section>
      )}

      {cs.flows && cs.flows.length > 0 && (
        <Section title="User flows">
          <div className="work-gallery">
            {cs.flows.map((w, idx) => <Shot key={w.src + idx} src={w.src} caption={w.caption} alt={`${p.title} user flow ${idx + 1}`} />)}
          </div>
        </Section>
      )}

      {/* Final UI / screenshots */}
      {p.images.length > 0 && (
        <Section title="Final UI">
          <div className="work-gallery">
            {p.images.map((u, idx) => <Shot key={u + idx} src={u} alt={`${p.title} screen ${idx + 1}`} />)}
          </div>
        </Section>
      )}

      {(cs.designSystem?.src || (cs.designSystem?.notes?.length ?? 0) > 0) && (
        <Section title="Design system">
          {cs.designSystem?.src && <Shot src={cs.designSystem.src} alt={`${p.title} design system`} />}
          {cs.designSystem?.notes && cs.designSystem.notes.length > 0 && (
            <ul className="work-list">{cs.designSystem.notes.map((n) => <li key={n}>{n}</li>)}</ul>
          )}
        </Section>
      )}

      {cs.prototype && (
        <Section title="Prototype">
          <p>
            <a href={cs.prototype.url} target="_blank" rel="noreferrer" className="work-inline-link">
              {cs.prototype.label || "Open interactive prototype"} <FaExternalLinkAlt aria-hidden="true" />
            </a>
          </p>
        </Section>
      )}

      {/* Outcome + metrics — verified only; empty otherwise */}
      <Section title="Outcome">
        {cs.outcome ? <p>{cs.outcome}</p> : (
          <p className="work-missing">
            A measurable outcome hasn&apos;t been added for this project. No metrics are invented.
          </p>
        )}
        {cs.metrics && cs.metrics.length > 0 && (
          <ul className="work-metrics">
            {cs.metrics.map((m) => (
              <li key={m.label}><b>{m.value}</b><span>{m.label}</span>{m.note && <small>{m.note}</small>}</li>
            ))}
          </ul>
        )}
      </Section>

      {cs.deliverables && cs.deliverables.length > 0 && (
        <Section title="Deliverables">
          <ul className="work-list">{cs.deliverables.map((d) => <li key={d}>{d}</li>)}</ul>
        </Section>
      )}

      {p.type === "dev" && p.code && (
        <Section title="Code excerpt">
          <details className="pm-code"><summary>View excerpt</summary><pre>{p.code}</pre></details>
        </Section>
      )}

      {p.video && (
        <Section title="Motion walkthrough">
          <video className="pm-video" src={p.video} controls playsInline preload="metadata" poster={p.images[0]} />
        </Section>
      )}

      <nav className="work-pager" aria-label="More case studies">
        <Link href={`/work/${prev.id}`}><FaArrowLeft aria-hidden="true" /> {prev.title}</Link>
        <Link className="work-all" href="/#projects">All work</Link>
        <Link href={`/work/${next.id}`}>{next.title} <FaArrowRight aria-hidden="true" /></Link>
      </nav>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd(p)) }} />
    </main>
  );
}
