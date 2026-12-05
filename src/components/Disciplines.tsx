"use client";
import Image from "next/image";
import Link from "next/link";
import { FaArrowRight, FaGithub } from "react-icons/fa";
import { all, disciplineById, type Discipline } from "@/data";
import { filterWork } from "@/lib/work";

function DisciplineBody({
  d,
  children,
}: {
  d: Discipline;
  children?: React.ReactNode;
}) {
  const featured = d.featuredId ? all.find((p) => p.id === d.featuredId) : undefined;
  const archiveLabel = d.id === "design" ? "See all design work" : "See all development work";

  return (
    <section id={d.id} className={`sec disc disc-${d.id}`}>
      <div className="disc-head">
        <div className="disc-kicker">
          <span className="disc-index" aria-hidden="true">{d.index}</span>
          <span className="eyebrow">{d.eyebrow}</span>
        </div>
        <h2>
          {d.title} <span>{d.accent}</span>
        </h2>
        <p className="section-lead">{d.lead}</p>
      </div>

      <ul className="disc-caps" aria-label={`${d.title} ${d.accent} capabilities`}>
        {d.capabilities.map((c, i) => (
          <li key={c.name} className="disc-cap glass">
            <span aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
            <b>{c.name}</b>
            <small>{c.detail}</small>
          </li>
        ))}
      </ul>

      {featured && (
        <article className="disc-feature glass">
          <div className="disc-feature-media">
            {featured.images[0] && (
              <Image
                src={featured.images[0]}
                alt={`${featured.title} preview`}
                fill
                sizes="(max-width: 900px) 100vw, 46vw"
                style={{ objectFit: "cover", objectPosition: "top center" }}
              />
            )}
            <span className="pcard-kind">
              {featured.type === "dev" ? "Development" : "UI/UX Design"}
            </span>
          </div>
          <div className="disc-feature-body">
            <span className="pm-kind">Featured project</span>
            <h3>{featured.title}</h3>
            {featured.summary && <p>{featured.summary}</p>}
            <ul className="pcard-tags" aria-label={`${featured.title} tools`}>
              {featured.tags.slice(0, 4).map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
            <div className="disc-actions">
              <Link href={`/work/${featured.id}`} className="btn primary">
                Open case study <FaArrowRight aria-hidden="true" />
              </Link>
              <button
                type="button"
                className="btn ghost"
                onClick={() => filterWork(featured.type)}
              >
                {archiveLabel}
              </button>
            </div>
          </div>
        </article>
      )}

      {children}

      {d.note && <p className="disc-note">{d.note}</p>}
    </section>
  );
}

export function DesignSection() {
  return <DisciplineBody d={disciplineById("design")} />;
}

export function DevelopmentSection() {
  const d = disciplineById("development");
  return (
    <DisciplineBody d={d}>
      <div className="disc-extra glass">
        <div>
          <h3>Code, in public</h3>
          <p>
            Repositories, live previews, and stack details are linked per project
            where they exist. Nothing is listed that is not publicly available.
          </p>
        </div>
        <a
          className="btn ghost"
          href="https://github.com/GimshanMkarunarathna"
          target="_blank"
          rel="noreferrer"
        >
          <FaGithub aria-hidden="true" /> GitHub profile
        </a>
      </div>
    </DisciplineBody>
  );
}

const marketingSteps = [
  ["Understand", "Audience, context, and the one job the content has to do."],
  ["Position", "The message and tone that make the product worth noticing."],
  ["Create", "Content, brand assets, and campaign concepts built on that message."],
  ["Measure", "Decide what matters before launch, then report honestly."],
];

export function MarketingSection() {
  const d = disciplineById("marketing");
  return (
    <DisciplineBody d={d}>
      <ol className="disc-process" aria-label="Marketing process">
        {marketingSteps.map(([title, detail], i) => (
          <li key={title} className="glass">
            <span aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
            <b>{title}</b>
            <small>{detail}</small>
          </li>
        ))}
      </ol>
      <div className="disc-extra glass">
        <div>
          <h3>Looking for marketing work?</h3>
          <p>
            Verified case studies and campaign results are added here only once
            they are real and approved. If you would like to discuss a specific
            channel or campaign, start a conversation.
          </p>
        </div>
        <a className="btn primary" href="#contact">
          Talk about a project <FaArrowRight aria-hidden="true" />
        </a>
      </div>
    </DisciplineBody>
  );
}
