/* Page-specific sections for /farming-systems (long-form editorial chapters). */
import useSectionReveal from '../../../hooks/useSectionReveal.js';
import Button from '../../ui/Button.jsx';
import { AccentTitle, SectionHead } from '../InnerShared.jsx';
import { Icon } from '../icons.jsx';
import {
  hero as HE, intro as IN, evolution as EV, sustainable as SU, integrated as IG, impact as IM, ict as IC, closing as CL,
} from '../../../data/inner/farmingSystems.js';

export function HeroCta() {
  return <div data-reveal=""><Button href={HE.cta.href} className="fs-hero__btn">{HE.cta.label}</Button></div>;
}

export function Intro() {
  const ref = useSectionReveal();
  return (
    <section className="in-sec fs-intro" ref={ref} aria-label="Introduction">
      <div className="in-wrap">
        <p className="fs-intro__lead" data-reveal="">{IN.lead}</p>
        <div className="fs-cols" data-reveal-group="">
          {IN.columns.map((t) => <p key={t.slice(0, 20)}>{t}</p>)}
        </div>
      </div>
    </section>
  );
}

export function Evolution() {
  const ref = useSectionReveal();
  return (
    <section className="in-sec in-sec--cream" ref={ref} aria-labelledby="fs-evo-title">
      <div className="in-wrap">
        <SectionHead title={EV.title} text={EV.text} id="fs-evo-title" className="fs-head" />
        <ol className="fs-timeline" data-reveal-group="">
          {EV.milestones.map((m) => (
            <li key={m.icon} className={`fs-milestone${m.dark ? ' fs-milestone--dark' : ''}`}>
              <div className="fs-milestone__node">
                <span className={`in-ico${m.dark ? ' in-ico--lime' : ''}`}><Icon name={m.icon} /></span>
                <span className="fs-milestone__rail" aria-hidden="true" />
              </div>
              <p>{m.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function Sustainable() {
  const ref = useSectionReveal();
  return (
    <section className="in-sec" ref={ref} aria-labelledby="fs-sus-title">
      <div className="in-wrap">
        <div className="fs-sus">
          <div className="fs-sus__photo" data-reveal-image=""><img src={SU.image} alt={SU.imageAlt} loading="lazy" /></div>
          <div className="fs-sus__copy">
            <AccentTitle parts={SU.title} id="fs-sus-title" className="fs-h2" />
            {SU.paragraphs.map((t) => <p key={t.slice(0, 20)} className="fs-body" data-reveal="">{t}</p>)}
          </div>
        </div>
        <blockquote className="fs-band" data-reveal="">
          <span className="fs-band__icon" aria-hidden="true"><Icon name="Sprout" size={40} /></span>
          <p>{SU.statement}</p>
        </blockquote>
        <p className="fs-body fs-after" data-reveal="">{SU.after}</p>
      </div>
    </section>
  );
}

export function Integrated() {
  const ref = useSectionReveal();
  return (
    <section className="in-sec in-sec--night fs-integrated" ref={ref} aria-labelledby="fs-int-title">
      <div className="in-wrap">
        <SectionHead title={IG.title} id="fs-int-title" dark className="fs-head--dark" />
        <div className="fs-int">
          <div className="fs-int__copy" data-reveal-group="">
            {IG.paragraphs.map((t) => <p key={t.slice(0, 20)}>{t}</p>)}
          </div>
          <div className="fs-int__visual">
            <div className="fs-int__photo" data-reveal-image=""><img src={IG.image} alt={IG.imageAlt} loading="lazy" /></div>
            <blockquote className="fs-question" data-reveal="">
              <span aria-hidden="true">“</span>
              <p>{IG.question}</p>
            </blockquote>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Impact() {
  const ref = useSectionReveal();
  return (
    <section className="in-sec in-sec--cream fs-impact" ref={ref} aria-labelledby="fs-impact-title">
      <div className="in-wrap">
        <span className="fs-impact__icon" aria-hidden="true" data-reveal=""><Icon name="TrendingUp" size={36} /></span>
        <AccentTitle parts={IM.title} id="fs-impact-title" className="fs-h2 fs-impact__title" />
        <p className="fs-impact__text" data-reveal="">{IM.text}</p>
      </div>
    </section>
  );
}

export function Ict() {
  const ref = useSectionReveal();
  return (
    <section className="in-sec" ref={ref} aria-labelledby="fs-ict-title">
      <div className="in-wrap fs-ict" data-reveal-group="">
        <div className="fs-ict__lead">
          <span className="in-ico in-ico--lime fs-ict__icon"><Icon name="Smartphone" size={34} /></span>
          <AccentTitle parts={IC.title} id="fs-ict-title" className="fs-h2" />
        </div>
        <div className="fs-ict__cards">
          {IC.cards.map((c) => (
            <article key={c.text.slice(0, 20)} className="fs-ict__card">
              <div className="fs-ict__photo"><img src={c.image} alt="" loading="lazy" /></div>
              <p>{c.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ClosingCta() {
  const ref = useSectionReveal();
  return (
    <section className="fs-closing" ref={ref} aria-label="Get in touch">
      <div className="in-wrap">
        <div className="fs-closing__panel" data-reveal="">
          <p>{CL.text}</p>
          <Button href={CL.cta.href} variant="forest">{CL.cta.label}</Button>
        </div>
      </div>
    </section>
  );
}
