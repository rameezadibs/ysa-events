import React, { useId, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Link } from 'react-router-dom';
import './Kay2Partnership.css';

const programmes = [
  {
    id: 'dais-pardais',
    name: 'Dais Pardais – Dubai Special',
    heading: 'DAIS PARDAIS / DUBAI SPECIAL',
    presenter: 'Hosted by Mr. Yasir Siddique',
    description:
      'Business success stories, exclusive interviews, entrepreneurship and corporate brand promotions.',
  },
  {
    id: 'kay2-sahar',
    name: 'KAY2 Sahar – Morning Show',
    heading: 'KAY2 SAHAR / MORNING SHOW',
    presenter: 'With Dr. Noor Ul Sabah',
    description:
      'Lifestyle, health, wellness, cooking, community discussions and sponsored brand integrations.',
  },
  {
    id: 'emirates-diary',
    name: 'Emirates Diary – Special Featured Programme',
    heading: 'EMIRATES DIARY / SPECIAL FEATURED PROGRAMME',
    presenter: 'Dubai Special Edition · KAY2 TV HD',
    description:
      'Inauguration, Gatherings, Business Promotions, Personal Interviews, Business Meetups',
  },
];

export default function Kay2Partnership() {
  const [active, setActive] = useState(0);
  const tabs = useRef([]);
  const id = useId();
  const reducedMotion = useReducedMotion();
  const duration = reducedMotion ? 0 : 0.35;

  function onTabKeyDown(event, index) {
    const total = programmes.length;
    const keys = {
      ArrowDown: (index + 1) % total,
      ArrowUp: (index + total - 1) % total,
      Home: 0,
      End: total - 1,
    };
    if (!(event.key in keys)) return;
    event.preventDefault();
    const next = keys[event.key];
    setActive(next);
    tabs.current[next]?.focus();
  }

  return (
    <section className="kay2-partnership" aria-labelledby={`${id}-heading`}>
      {/* 1. PRESERVED IVORY EDITORIAL INTRODUCTION */}
      <div className="kay2-intro">
        <div className="kay2-editorial">
          <p className="kay2-eyebrow">TELEVISION MEDIA PARTNERSHIP</p>
          <h2 id={`${id}-heading`}>
            <span>BEYOND THE</span>
            <em>SCREEN.</em>
          </h2>
        </div>
        <div className="kay2-copy">
          <h3>Our Television Media Partner – KAY2 TV</h3>
          <p>
            YSA Media proudly collaborates with KAY2 TV to provide businesses with television
            advertising, sponsored content and brand promotion opportunities.
          </p>
          <p>
            Our television platforms offer businesses opportunities to connect with audiences across
            Pakistan, the UAE, GCC countries and international markets.
          </p>
        </div>
      </div>

      {/* 2. INTERACTIVE PROGRAMME SHOWCASE (NO PICTURES) */}
      <div className="kay2-showcase">
        <div
          className="kay2-selector"
          role="tablist"
          aria-label="Featured television programmes"
          aria-orientation="vertical"
        >
          <p className="kay2-selector-label">FEATURED PROGRAMMES // 01 — 03</p>
          {programmes.map((programme, index) => (
            <button
              key={programme.id}
              ref={(element) => {
                tabs.current[index] = element;
              }}
              type="button"
              role="tab"
              id={`${id}-tab-${index}`}
              aria-controls={`${id}-panel-${index}`}
              aria-selected={active === index}
              tabIndex={active === index ? 0 : -1}
              onClick={() => setActive(index)}
              onKeyDown={(event) => onTabKeyDown(event, index)}
            >
              {active === index && (
                <motion.span
                  className="kay2-active-line"
                  layoutId={`${id}-indicator`}
                  transition={{ duration }}
                />
              )}
              <span className="kay2-tab-num">0{index + 1}</span>
              <span className="kay2-tab-name">{programme.name}</span>
            </button>
          ))}
        </div>

        <div className="kay2-feature">
          <div className="kay2-details-column">
            {programmes.map((programme, index) => (
              <div
                key={programme.id}
                role="tabpanel"
                id={`${id}-panel-${index}`}
                aria-labelledby={`${id}-tab-${index}`}
                tabIndex={active === index ? 0 : -1}
                className={active === index ? 'kay2-panel' : 'sr-only'}
              >
                <motion.div
                  className="kay2-caption"
                  key={`${programme.id}-${active === index}`}
                  initial={
                    active === index
                      ? { opacity: reducedMotion ? 1 : 0, y: reducedMotion ? 0 : 8 }
                      : false
                  }
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration }}
                >
                  <span className="kay2-panel-meta">
                    PROGRAMME 0{index + 1} // KAY2 TV
                  </span>
                  <h3>{programme.heading}</h3>
                  <p className="kay2-presenter">{programme.presenter}</p>
                  <p className="kay2-description">{programme.description}</p>
                </motion.div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 3. PRESERVED TELEVISION ADVERTISING CTA */}
      <div className="kay2-cta">
        <p>YOUR BRAND. ON A BIGGER STAGE.</p>
        <Link to="/contact">DISCUSS TV ADVERTISING</Link>
      </div>
    </section>
  );
}
