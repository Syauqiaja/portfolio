import React from 'react';
import Icon from './Icon';
import Reveal from './Reveal';
import { faqs } from '../data';

/** Plain question-and-answer facts. Uses <details> so the text is in the HTML even when collapsed. */
const Faq = () => (
  <section id="faq" className="section scroll-mt-16" aria-labelledby="faq-title">
    <div className="container-page">
      <Reveal className="mx-auto max-w-2xl text-center">
        <h2 id="faq-title" className="text-heading-sm text-ink md:text-heading">
          Quick facts
        </h2>
        <p className="mt-4 text-body-lg text-steel">The short answers, if you&apos;re in a hurry.</p>
      </Reveal>

      <div className="mx-auto mt-10 max-w-3xl space-y-3">
        {faqs.map((f, i) => (
          <Reveal key={f.q} delay={60 + i * 40}>
            <details className="card group p-0 [&_summary::-webkit-details-marker]:hidden" open={i === 0}>
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 font-display text-body font-medium text-ink md:p-6">
                <h3>{f.q}</h3>
                <Icon
                  name="chevronDown"
                  size={18}
                  className="shrink-0 text-teal transition-transform duration-200 group-open:rotate-180"
                />
              </summary>
              <p className="px-5 pb-5 text-body-sm text-steel md:px-6 md:pb-6">{f.a}</p>
            </details>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);

export default Faq;
