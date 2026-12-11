/* Page-specific sections for /agricultural-value-chain. */
import useSectionReveal from '../../../hooks/useSectionReveal.js';
import Button from '../../ui/Button.jsx';
import { AccentTitle, Eyebrow, SectionHead, InnerVideo } from '../InnerShared.jsx';
import { Icon } from '../icons.jsx';
import { hero as HE, benefits as BE, digital as DI, presence as PR } from '../../../data/inner/valueChain.js';

const pad = (i) => String(i + 1).padStart(2, '0');

/** Two Poppins lead lines under the hero title (second in accent green). */
export function HeroLeads() {
  return HE.leads.map((t, i) => <p key={t} className={`vc-lead${i ? ' vc-lead--accent' : ''}`} data-reveal="">{t}</p>);
}

export function Benefits() {
  const ref = useSectionReveal();
  return (
    <section className="in-sec in-sec--cream" ref={ref} aria-labelledby="vc-benefits-title">
      <div className="in-wrap">
        <SectionHead eyebrow={BE.eyebrow} title={BE.title} text={BE.text} id="vc-benefits-title" className="vc-benefits__head" />
        <ul className="vc-benefits" data-reveal-group="">
          {BE.items.map((it) => (
            <li key={it.text} className={`vc-benefit${it.tone ? ` vc-benefit--${it.tone}` : ''}`}>
              <span className="in-ico"><Icon name={it.icon} /></span>
              <p>{it.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function DigitalVideo() {
  const ref = useSectionReveal();
  return (
    <section className="in-sec in-sec--night" ref={ref} aria-labelledby="vc-digital-title">
      <div className="in-wrap">
        <SectionHead title={DI.title} id="vc-digital-title" dark center className="vc-digital__head" />
        <InnerVideo {...DI.video} className="vc-digital__video" />
      </div>
    </section>
  );
}

export function GlobalPresence() {
  const ref = useSectionReveal();
  const F = PR.features;
  return (
    <section className="in-sec vc-presence" ref={ref} aria-labelledby="vc-presence-title">
      <div className="in-wrap">
        <SectionHead title={PR.title} id="vc-presence-title" />
        <ul className="vc-stats" data-reveal-group="">
          {PR.stats.map((s, i) => (
            <li key={s.label} className={`in-feat vc-stat${i === 0 ? ' in-feat--dark' : ''}`}>
              <div className="in-feat__top">
                <span className={`in-ico${i === 0 ? ' in-ico--lime' : ''}`}><Icon name={s.icon} size={26} /></span>
                <span className="in-num">{pad(i)}</span>
              </div>
              <p className="vc-stat__value">{s.value}</p>
              <p className="in-feat__text">{s.label}</p>
            </li>
          ))}
        </ul>
        <div className="vc-features">
          <div className="vc-features__intro">
            <Eyebrow dark>{F.eyebrow}</Eyebrow>
            <AccentTitle parts={F.title} className="vc-features__title" />
            <p className="vc-features__text" data-reveal="">{F.text}</p>
            <div className="vc-features__photo" data-reveal-image=""><img src={F.image} alt={F.imageAlt} loading="lazy" /></div>
            <div data-reveal=""><Button href={F.cta.href}>{F.cta.label}</Button></div>
          </div>
          <ul className="vc-features__grid" data-reveal-group="">
            {F.items.map((it, i) => (
              <li key={it.title}>
                <span className={`in-ico in-ico--sm${i === 0 ? ' in-ico--lime' : ' vc-ico'}`}><Icon name={it.icon} size={22} /></span>
                <h3>{it.title}</h3>
                <p>{it.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

