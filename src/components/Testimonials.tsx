import { FaQuoteLeft } from "react-icons/fa";
import { testimonials } from "@/data";

export default function Testimonials() {
  // No real testimonials have been provided yet, so the section stays hidden
  // rather than showing invented quotes. Add entries in src/data.ts.
  if (!testimonials.length) return null;

  return (
    <section id="testimonials" className="sec testimonials">
      <div className="section-head">
        <span className="eyebrow">KIND WORDS</span>
        <h2>What people <span>say</span></h2>
      </div>
      <div className="testimonial-grid">
        {testimonials.map((t) => (
          <figure key={`${t.name}-${t.role}`} className="testimonial-card glass">
            <FaQuoteLeft className="quote-icon" aria-hidden="true" />
            <blockquote>{t.quote}</blockquote>
            <figcaption>
              {t.avatar && (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={t.avatar} alt="" width={44} height={44} loading="lazy" />
              )}
              <span>
                <b>{t.name}</b>
                <small>{t.role}</small>
              </span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
