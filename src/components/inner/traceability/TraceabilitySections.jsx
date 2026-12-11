/* Page-specific sections for /farm-traceability. */
import { Check } from 'lucide-react';
import useSectionReveal from '../../../hooks/useSectionReveal.js';
import { gsap, MQ } from '../../../animations/gsapConfig.js';
import { AccentTitle, SectionHead, InnerVideo } from '../InnerShared.jsx';
import { Icon } from '../icons.jsx';
import { platform as PL, tech as TE, sectors as SE, benefits as BE, blockchain as BC, features as FE } from '../../../data/inner/traceability.js';

const pad = (i) => String(i + 1).padStart(2, '0');

export function PlatformFeatures() {
  const ref = useSectionReveal();
  return (
    <section className="in-sec in-sec--cream" ref={ref} aria-labelledby="ft-platform-title">
      <div className="in-wrap">
        <SectionHead title={PL.title} id="ft-platform-title" />
        <ul className="ft-platform" data-reveal-group="">
          {PL.items.map((it, i) => (
            <li key={it.title} className={`in-feat${i === 0 ? ' in-feat--dark' : ''}`}>
              <div className="in-feat__top">
                <span className={`in-ico${i === 0 ? ' in-ico--lime' : ''}`}><Icon name={it.icon} /></span>
                <span className="in-num">{pad(i)}</span>
              </div>
              <h3 className="in-feat__title">{it.title}</h3>
              <p className="in-feat__text">{it.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* Tech diagram: bands sweep in, the core pops, nodes fly out from the centre,
   then a slow idle float. Skipped entirely under prefers-reduced-motion. */
function animateTech(root) {
  const mm = gsap.matchMedia();
  mm.add(MQ.motion, () => {
    const cycle = root.querySelector('.ft-cycle');
    const bands = cycle.querySelectorAll('.ft-cycle__band');
    const core = cycle.querySelector('.ft-cycle__core');
    const nodes = gsap.utils.toArray(cycle.querySelectorAll('.ft-cycle__node'));
    const video = root.querySelector('.ft-tech > :last-child');

    // Offset of each node from the diagram centre, so it can start "inside" the core.
    const toCentre = (axis) => (i, el) => {
      const c = cycle.getBoundingClientRect();
      const r = el.getBoundingClientRect();
      return axis === 'x'
        ? c.left + c.width / 2 - (r.left + r.width / 2)
        : c.top + c.height / 2 - (r.top + r.height / 2);
    };

    const tl = gsap.timeline({ scrollTrigger: { trigger: cycle, start: 'top 80%', once: true } });
    tl.from(bands, { scaleX: 0, opacity: 0, duration: 1.2, stagger: 0.15, ease: 'expo.out' })
      .from(core, { scale: 0.4, opacity: 0, duration: 0.9, ease: 'back.out(1.8)' }, 0.25)
      .from(nodes, { x: toCentre('x'), y: toCentre('y'), scale: 0.3, opacity: 0, duration: 1.1, stagger: 0.1, ease: 'expo.out' }, 0.55)
      .from(nodes.map((n) => n.querySelector('svg')), { rotate: -90, scale: 0, duration: 0.7, stagger: 0.1, ease: 'back.out(2)' }, 0.95)
      .add(() => cycle.classList.add('is-live'));
    if (video) tl.from(video, { x: 60, opacity: 0, duration: 1.1, ease: 'expo.out' }, 0.3);

    // Idle: each node drifts on its own rhythm once it has landed. Created here
    // (paused) so matchMedia reverts them on unmount; started after the entrance.
    const floats = nodes.map((n, i) =>
      gsap.to(n, { y: i % 2 ? 8 : -8, duration: 2.6 + i * 0.35, ease: 'sine.inOut', yoyo: true, repeat: -1, paused: true }),
    );
    tl.add(() => floats.forEach((f) => f.play()));
  });
  return () => mm.revert();
}

export function TechPlatform() {
  const ref = useSectionReveal(animateTech);
  return (
    <section className="in-sec in-sec--night" ref={ref} aria-labelledby="ft-tech-title">
      <div className="in-wrap">
        <SectionHead title={TE.title} id="ft-tech-title" dark center />
        <div className="ft-tech">
          <div className="ft-cycle">
            <span className="ft-cycle__band ft-cycle__band--a" aria-hidden="true" />
            <span className="ft-cycle__band ft-cycle__band--b" aria-hidden="true" />
            <div className="ft-cycle__core">
              <strong>{TE.core.brand[0]}<span>{TE.core.brand[1]}</span></strong>
              <span>{TE.core.label}</span>
            </div>
            <ul className="ft-cycle__nodes" aria-label="Technologies">
              {TE.nodes.map((n) => (
                <li key={n.label} className="ft-cycle__node"><Icon name={n.icon} size={40} /><span>{n.label}</span></li>
              ))}
            </ul>
          </div>
          <InnerVideo {...TE.video} />
        </div>
      </div>
    </section>
  );
}

export function Sectors() {
  const ref = useSectionReveal();
  return (
    <section className="in-sec" ref={ref} aria-labelledby="ft-sectors-title">
      <div className="in-wrap">
        <SectionHead title={SE.title} text={SE.text} id="ft-sectors-title" className="ft-sectors__head" />
        <ul className="in-tiles" data-reveal-group="">
          {SE.items.map((it, i) => (
            <li key={it.label} className="in-tile">
              <span className={`in-ico in-ico--sm${i % 2 ? '' : ' in-ico--lime'}`}><Icon name={it.icon} size={22} /></span>
              <span className="in-tile__label">{it.label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function BenefitsBlockchain() {
  const ref = useSectionReveal();
  return (
    <section className="in-sec in-sec--cream" ref={ref} aria-label="Benefits and blockchain">
      <div className="in-wrap in-duo" data-reveal-group="">
        <div className="in-panel">
          <h2 className="in-panel__title in-panel__head">{BE.title}</h2>
          <ul className="in-rules">
            {BE.items.map((t) => (
              <li key={t}><span className="in-check" aria-hidden="true"><Check size={15} strokeWidth={2.5} /></span>{t}</li>
            ))}
          </ul>
        </div>
        <div className="in-panel in-panel--dark">
          <div className="in-panel__head">
            <AccentTitle parts={BC.title} className="in-panel__title" />
            <span className="in-ico in-ico--lime" aria-hidden="true"><Icon name="Boxes" size={29} /></span>
          </div>
          <ol className="in-rules">
            {BC.items.map((t, i) => <li key={t}><span className="in-num">{pad(i)}</span>{t}</li>)}
          </ol>
        </div>
      </div>
    </section>
  );
}

export function TraceFeatures() {
  const ref = useSectionReveal();
  return (
    <section className="in-sec" ref={ref} aria-labelledby="ft-features-title">
      <div className="in-wrap in-split">
        <div className="in-split__photo" data-reveal-image=""><img src={FE.image} alt={FE.imageAlt} loading="lazy" /></div>
        <div className="in-split__copy">
          <AccentTitle parts={FE.title} id="ft-features-title" />
          <p className="in-split__text" data-reveal="">{FE.text}</p>
          <ol className="in-numlist" data-reveal-group="">
            {FE.items.map((t, i) => <li key={t.slice(0, 20)}><span className="in-num">{pad(i)}</span><span>{t}</span></li>)}
          </ol>
        </div>
      </div>
    </section>
  );
}
