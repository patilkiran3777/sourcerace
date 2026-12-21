/* Page-specific sections for /farming-systems (long-form editorial chapters). */
import useSectionReveal from '../../../hooks/useSectionReveal.js';
import Button from '../../ui/Button.jsx';
import { AccentTitle, SectionHead, CheckList } from '../InnerShared.jsx';
import { Icon } from '../icons.jsx';
import {
  hero as HE, intro as IN, evolution as EV, sustainable as SU, integrated as IG, impact as IM, ict as IC, closing as CL,
} from '../../../data/inner/farmingSystems.js';

/* Figma "Farming / Point card": icon tile + title + one-line body (light or dark). */
function PointCard({ icon, title, text, dark }) {
  return (
    <li className={`fs-point${dark ? ' fs-point--dark' : ''}`}>
      <span className={`fs-point__ico${dark ? ' is-lime' : ''}`}><Icon name={icon} size={26} /></span>
      <h3>{title}</h3>
      <p>{text}</p>
    </li>
  );
}

/* Figma "Farming / Chip": dot + label pill. */
function Chips({ items, label }) {
  return (
    <ul className="fs-chips" aria-label={label}>
      {items.map((t) => <li key={t}>{t}</li>)}
    </ul>
  );
}

export function HeroCta() {
  return <div data-reveal=""><Button href={HE.cta.href} className="fs-hero__btn">{HE.cta.label}</Button></div>;
}

export function Intro() {
  const ref = useSectionReveal();
  return (
    <section className="in-sec fs-intro" ref={ref} aria-label="Introduction">
      <div className="in-wrap">
        <p className="fs-intro__lead" data-reveal="">{IN.lead}</p>
        <ul className="fs-points" data-reveal-group="">
          {IN.points.map((pt) => <PointCard key={pt.title} {...pt} />)}
        </ul>
      </div>
    </section>
  );
}

export function Evolution() {
  const ref = useSectionReveal();
  return (
    <section className="in-sec in-sec--cream" ref={ref} aria-labelledby="fs-evo-title">
      <div className="in-wrap">
        <SectionHead
          title={EV.title} id="fs-evo-title" className="fs-head"
          aside={(
            <div className="fs-head__copy" data-reveal="">
              <p>{EV.text}</p>
              <Chips items={EV.innovations} label="Key innovations" />
            </div>
          )}
        />
        <ol className="fs-timeline" data-reveal-group="">
          {EV.milestones.map((m) => (
            <li key={m.icon} className={`fs-milestone${m.dark ? ' fs-milestone--dark' : ''}`}>
              <div className="fs-milestone__node">
                <span className={`in-ico${m.dark ? ' in-ico--lime' : ''}`}><Icon name={m.icon} /></span>
                <span className="fs-milestone__rail" aria-hidden="true" />
              </div>
              <div className="fs-milestone__title">
                <p className="fs-milestone__era">{m.era}</p>
                <h3>{m.title}</h3>
              </div>
              <CheckList items={m.points} dark={m.dark} />
              {m.outcome && <p className="fs-milestone__outcome">→ {m.outcome}</p>}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function Sustainable() {
  const ref = useSectionReveal();
  const AF = SU.after;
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
        <div className="fs-after">
          <div className="fs-after__photo" data-reveal-image=""><img src={AF.image} alt={AF.imageAlt} loading="lazy" /></div>
          <div className="fs-after__copy" data-reveal="">
            <p className="fs-body">{AF.lead}</p>
            <Chips items={AF.dimensions} label="Dimensions of sustainable integrated farming" />
            <p className="fs-body">{AF.text}</p>
          </div>
        </div>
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
          <div className="fs-int__copy">
            <p data-reveal="">{IG.lead}</p>
            <ul className="fs-points fs-points--2" data-reveal-group="">
              {IG.benefits.map((pt) => <PointCard key={pt.title} {...pt} dark />)}
            </ul>
            <div className="fs-split" data-reveal="">
              <p className="fs-split__label">{IG.split.label}</p>
              <p>{IG.split.text}</p>
            </div>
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
