/* Page-specific sections for /supply-chain-management. */
import useSectionReveal from '../../../hooks/useSectionReveal.js';
import Button from '../../ui/Button.jsx';
import { AccentTitle, Eyebrow, CheckList } from '../InnerShared.jsx';
import { benefit as BE, gps as GP, cta as CT } from '../../../data/inner/supplyChain.js';

export function Benefit() {
  const ref = useSectionReveal();
  return (
    <section className="in-sec" ref={ref} aria-labelledby="sc-benefit-title">
      <div className="in-wrap in-split">
        <div className="in-split__photo sc-benefit__photo" data-reveal-image=""><img src={BE.image} alt={BE.imageAlt} loading="lazy" /></div>
        <div className="in-split__copy">
          <AccentTitle parts={BE.title} id="sc-benefit-title" className="sc-h2" />
          <p className="in-split__text sc-text" data-reveal="">{BE.text}</p>
        </div>
      </div>
    </section>
  );
}

/* Pin positions on the 820×720 visual (Figma). */
const PINS = [[14.6, 83.3], [43.9, 52.8], [78, 22.2]];

export function GpsTracking() {
  const ref = useSectionReveal();
  return (
    <section className="in-sec in-sec--night sc-gps" ref={ref} aria-labelledby="sc-gps-title">
      <div className="in-wrap in-split in-split--rev">
        <div className="sc-map" data-reveal-image="">
          <img src={GP.image} alt="" loading="lazy" />
          <svg className="sc-map__route" viewBox="0 0 820 720" preserveAspectRatio="none" aria-hidden="true">
            <path d="M120 600 C 220 520, 290 430, 360 380 S 560 250, 640 160" pathLength="100" />
          </svg>
          {PINS.map(([x, y], i) => (
            <span key={GP.pins[i]} className="sc-map__pin" style={{ left: `${x}%`, top: `${y}%`, '--i': i }}>
              <span className="sr-only">{GP.pins[i]}</span>
            </span>
          ))}
        </div>
        <div className="in-split__copy">
          <div>
            <Eyebrow dark>{GP.eyebrow}</Eyebrow>
            <AccentTitle parts={GP.title} id="sc-gps-title" className="in-h2" />
          </div>
          <p className="in-split__text" data-reveal="">{GP.text}</p>
          <CheckList items={GP.benefits} dark />
        </div>
      </div>
    </section>
  );
}

export function TryCta() {
  const ref = useSectionReveal();
  return (
    <section className="sc-cta" ref={ref} aria-labelledby="sc-cta-title">
      <div className="in-wrap">
        <div className="sc-cta__box" data-reveal="">
          <div className="sc-cta__band"><h2 id="sc-cta-title" className="sc-cta__title">{CT.title}</h2></div>
          <div className="sc-cta__body">
            <p className="sc-cta__lead">{CT.lead}</p>
            <p className="sc-cta__text">{CT.text}</p>
            <Button href={CT.button.href} className="sc-cta__btn">{CT.button.label}</Button>
          </div>
        </div>
      </div>
    </section>
  );
}
