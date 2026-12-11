import React, { useId, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Link } from 'react-router-dom';
import './Kay2Partnership.css';

const programmes = [
  {
    name: 'Dais Pardais – Dubai Special',
    heading: 'DAIS PARDAIS / DUBAI SPECIAL',
    description: 'Business success stories, exclusive interviews, entrepreneurship and corporate brand promotions.',
    image: 'dais-studio-demo',
    alt: 'Illustrative studio interview with two people seated in front of the Dubai skyline.',
    note: 'AI-generated demonstration image',
  },
  {
    name: 'KAY2 Sahar – Morning Show',
    heading: 'KAY2 SAHAR / MORNING SHOW',
    description: 'Lifestyle, health, wellness, cooking, community discussions and sponsored brand integrations.',
    image: 'sahar-demo',
    alt: 'Demonstration photograph of a presenter speaking with two guests in a television studio.',
    note: 'Demonstration image · Not a programme episode',
  },
  {
    name: 'Emirates Diary – Special Featured Programme',
    heading: 'EMIRATES DIARY / SPECIAL FEATURED PROGRAMME',
    description: 'Inauguration, Gatherings, Business Promotions, Personal Interviews, Business Meetups',
    image: 'emirates-demo',
    alt: 'Demonstration photograph of attendees gathered at a business conference.',
    note: 'Demonstration image · Not a programme episode',
  },
];

export default function Kay2Partnership() {
  const [active, setActive] = useState(0);
  const tabs = useRef([]);
  const id = useId();
  const reducedMotion = useReducedMotion();
  const duration = reducedMotion ? 0 : 0.4;

  function onKeyDown(event, index) {
    const keys = { ArrowDown: (index + 1) % 3, ArrowUp: (index + 2) % 3, Home: 0, End: 2 };
    if (!(event.key in keys)) return;
    event.preventDefault();
    setActive(keys[event.key]);
    tabs.current[keys[event.key]]?.focus();
  }

  return (
    <section className="kay2-partnership" aria-labelledby={`${id}-heading`}>
      <div className="kay2-intro">
        <div className="kay2-editorial">
          <p className="kay2-eyebrow">TELEVISION MEDIA PARTNERSHIP</p>
          <h2 id={`${id}-heading`}><span>BEYOND THE</span><em>SCREEN.</em></h2>
        </div>
        <div className="kay2-copy">
          <h3>Our Television Media Partner – KAY2 TV</h3>
          <p>YSA Media proudly collaborates with KAY2 TV to provide businesses with television advertising, sponsored content and brand promotion opportunities.</p>
          <p>Our television platforms offer businesses opportunities to connect with audiences across Pakistan, the UAE, GCC countries and international markets.</p>
        </div>
      </div>

      <div className="kay2-showcase">
        <div className="kay2-selector" role="tablist" aria-label="Featured television programmes" aria-orientation="vertical">
          {programmes.map((programme, index) => (
            <button key={programme.image} ref={element => { tabs.current[index] = element; }}
              type="button" role="tab" id={`${id}-tab-${index}`} aria-controls={`${id}-panel-${index}`}
              aria-selected={active === index} tabIndex={active === index ? 0 : -1}
              onClick={() => setActive(index)} onKeyDown={event => onKeyDown(event, index)}>
              {active === index && <motion.span className="kay2-active-line" layoutId={`${id}-indicator`} transition={{ duration }} />}
              {programme.name}
            </button>
          ))}
        </div>
        <div className="kay2-feature">
          <div className="kay2-photo">
            <AnimatePresence initial={false}>
              <motion.img key={programmes[active].image}
                src={`/partnership/${programmes[active].image}-1280.jpg`}
                srcSet={`/partnership/${programmes[active].image}-640.jpg 640w, /partnership/${programmes[active].image}-1280.jpg 1280w`}
                sizes="(max-width: 767px) 100vw, 65vw" width="1280" height="720"
                alt={programmes[active].alt} loading="lazy" decoding="async"
                initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration }} />
            </AnimatePresence>
            <span className="kay2-image-note">{programmes[active].note}</span>
          </div>
          {programmes.map((programme, index) => (
            <div key={programme.image} role="tabpanel" id={`${id}-panel-${index}`}
              aria-labelledby={`${id}-tab-${index}`} tabIndex={active === index ? 0 : -1}
              className={active === index ? 'kay2-panel' : 'sr-only'}>
              <motion.div className="kay2-caption" initial={false}
                animate={{ opacity: 1, y: 0 }} key={`${programme.image}-${active === index}`}
                {...(active === index ? { initial: { opacity: reducedMotion ? 1 : 0, y: reducedMotion ? 0 : 8 } } : {})}
                transition={{ duration }}>
                <h3>{programme.heading}</h3>
                <p>{programme.description}</p>
              </motion.div>
            </div>
          ))}
        </div>
      </div>
      <div className="kay2-cta">
        <p>YOUR BRAND. ON A BIGGER STAGE.</p>
        <Link to="/contact">DISCUSS TV ADVERTISING</Link>
      </div>
    </section>
  );
}
