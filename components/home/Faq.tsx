import { Plus } from "lucide-react";
import { FAQ, SITE } from "@/lib/content";

export default function Faq() {
  return (
    <section
      id="faq"
      className="faq-section shell section-space"
      aria-labelledby="faq-title"
    >
      <div className="faq-heading">
        <p className="eyebrow">Before we begin</p>
        <h2 id="faq-title" className="section-title">
          Good questions.
          <br />
          Straight answers.
        </h2>
        <p>
          Have something else in mind?
          <br />
          <a href={`mailto:${SITE.email}`} className="link">
            I’m an email away.
          </a>
        </p>
      </div>
      <div className="faq-list">
        {FAQ.map((faq, i) => (
          <details key={faq.q} className="faq-item reveal" open={i === 0}>
            <summary>
              <h3>{faq.q}</h3>
              <Plus size={20} />
            </summary>
            <p>{faq.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
