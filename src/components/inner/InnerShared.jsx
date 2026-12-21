/*
 * Building blocks shared by the solution inner pages (Figma "inner page" →
 * "… · option 2 style (live copy)" frames): headings, the hero with the
 * overlapping demo form, case-study carousel, "Explore more solutions",
 * Customers logo marquee, Media & Whitepaper and the FAQ accordion.
 *
 * Page-specific sections live in components/inner/<page>/ and compose these.
 */
import { Fragment, useEffect, useId, useRef, useState } from 'react';
import PropTypes from 'prop-types';
import { ChevronDown, Check, Play } from 'lucide-react';
import VideoModal from '../ui/VideoModal.jsx';
import Button from '../ui/Button.jsx';
import { ArrowRight } from '../ui/Icons.jsx';
import useCarousel from '../ui/useCarousel.js';
import Marquee from '../ui/Marquee.jsx';
import useSectionReveal from '../../hooks/useSectionReveal.js';
import { gsap, useGSAP, MQ } from '../../animations/gsapConfig.js';
import { SOLUTION_PAGES, explore as EX, caseStudies as CS, mediaWhitepaper as MW, demoForm as DF } from '../../data/inner/shared.js';
import { trustedBrands } from '../../data/content.js';
import '../../styles/sections/cases.css';
import '../../styles/sections/brands.css'; // .logo-tile marquee styling
import '../../styles/sections/experience.css'; // .video-modal
import '../../styles/pages/inner.css';

const partsShape = PropTypes.oneOfType([PropTypes.string, PropTypes.arrayOf(PropTypes.string)]);

/**
 * Two-tone heading. `parts` alternates plain / accent: ['Food ', 'Traceability', ' System'].
 * Words are wrapped for the shared masked reveal ([data-split]); screen readers get plain text.
 */
export function AccentTitle({ as: Tag = 'h2', parts, className = '', ...rest }) {
  const list = Array.isArray(parts) ? parts : [parts];
  const label = list.join('');
  // Group into words across part boundaries so "field" + ", across" never breaks before the comma.
  const words = [];
  let glue = false;
  list.forEach((part, pi) => {
    part.split(/(\s+)/).forEach((tok) => {
      if (tok === '') return;
      if (/^\s+$/.test(tok)) { glue = false; return; }
      const bit = { text: tok, accent: pi % 2 === 1 };
      if (glue && words.length) words[words.length - 1].push(bit);
      else words.push([bit]);
      glue = true;
    });
    if (/\s$/.test(part)) glue = false;
  });
  return (
    <Tag className={`in-title ${className}`} aria-label={label} data-split="" {...rest}>
      <span aria-hidden="true">
        {words.map((bits, wi) => (
          <Fragment key={wi}>
            {wi > 0 && ' '}
            <span className={`split-word${bits.every((b) => b.accent) ? ' split-accent' : ''}`}>
              <span>
                {bits.length === 1 ? bits[0].text : bits.map((b, bi) => (
                  <span key={bi} className={b.accent ? 'split-accent' : undefined}>{b.text}</span>
                ))}
              </span>
            </span>
          </Fragment>
        ))}
      </span>
    </Tag>
  );
}
AccentTitle.propTypes = { as: PropTypes.elementType, parts: partsShape.isRequired, className: PropTypes.string };

export function Eyebrow({ children, dark, className = '' }) {
  return <p className={`in-eyebrow${dark ? ' in-eyebrow--dark' : ''} ${className}`} data-reveal="">{children}</p>;
}
Eyebrow.propTypes = { children: PropTypes.node, dark: PropTypes.bool, className: PropTypes.string };

/** Eyebrow + two-tone title (+ optional intro text / right-hand slot). */
export function SectionHead({ eyebrow, title, text, id, dark, center, aside, className = '' }) {
  return (
    <div className={`in-head${center ? ' in-head--center' : ''}${aside || text ? ' in-head--split' : ''} ${className}`}>
      <div className="in-head__main">
        {eyebrow && <Eyebrow dark={dark}>{eyebrow}</Eyebrow>}
        <AccentTitle id={id} parts={title} className={`in-h2${dark ? ' in-h2--dark' : ''}`} />
      </div>
      {text && <p className="in-head__text" data-reveal="">{text}</p>}
      {aside}
    </div>
  );
}
SectionHead.propTypes = {
  eyebrow: PropTypes.node, title: partsShape.isRequired, text: PropTypes.node, id: PropTypes.string,
  dark: PropTypes.bool, center: PropTypes.bool, aside: PropTypes.node, className: PropTypes.string,
};

/** Check-mark list (Figma "Farming / List item"): lime-tinted check badge + one line each. */
export function CheckList({ items, dark, className = '' }) {
  return (
    <ul className={`in-checks${dark ? ' in-checks--dark' : ''} ${className}`} data-reveal-group="">
      {items.map((t) => (
        <li key={t}><span className="in-checks__ico" aria-hidden="true"><Check size={15} strokeWidth={2.5} /></span>{t}</li>
      ))}
    </ul>
  );
}
CheckList.propTypes = { items: PropTypes.arrayOf(PropTypes.string).isRequired, dark: PropTypes.bool, className: PropTypes.string };

/** Underlined uppercase text link with arrow ("View all case studies →"). */
export function TextLink({ href, children, light, className = '' }) {
  return (
    <a className={`in-link${light ? ' in-link--light' : ''} ${className}`} href={href}>
      <span>{children}</span>
      <ArrowRight size={18} />
    </a>
  );
}
TextLink.propTypes = { href: PropTypes.string, children: PropTypes.node, light: PropTypes.bool, className: PropTypes.string };

/** Sets the document title for a page. */
export function usePageTitle(title) {
  useEffect(() => { if (title) document.title = title; }, [title]);
}

/*
 * Page wrapper that layers the /agriculture-solutions scroll feel on top of
 * the per-section reveals: scroll-scrubbed photo parallax (hero drifts as the
 * page leaves it, section photos glide inside their frames) and big panels
 * that scale up as they arrive, like the lime CTA there. Section reveals run
 * first (child effects), so these only add scrubbed motion on top.
 */
// Wrappers around the big rounded panels. The panels themselves already have
// reveal tweens on their transform, so the scale-up goes on the parent.
const SCRUB_PANELS = [
  '.in-media__grid',
  '.cf-closing > .in-wrap', '.fs-closing > .in-wrap', '.sc-cta > .in-wrap',
].join(', ');

export function InnerPage({ children, className = '' }) {
  const ref = useRef(null);
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add(MQ.motion, () => {
      const root = ref.current;
      root.classList.add('has-scroll-fx');

      // Photos move with `top` (a CSS variable) and panels scale on their
      // wrappers, so nothing here shares `transform` with the section reveals:
      // GSAP owns that per element, and sharing it froze reveals half-way.

      // Hero photo: drifts down as the page leaves the hero, like the agriculture hero.
      const hero = root.querySelector('.in-hero');
      const heroFrame = hero?.querySelector('.in-hero__photo');
      if (heroFrame?.querySelector(':scope > img')) {
        heroFrame.classList.add('is-parallax', 'is-parallax--hero');
        gsap.fromTo(heroFrame, { '--py': '-6%' }, { '--py': '0%', ease: 'none', scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true } });
      }

      // Section photos: the image glides inside its clipped frame. Only frames
      // holding a lone image, so pins / overlays drawn over a photo stay put.
      root.querySelectorAll('[data-reveal-image]').forEach((frame) => {
        if (frame.closest('.in-hero') || frame.children.length !== 1) return;
        if (frame.firstElementChild.tagName !== 'IMG' || getComputedStyle(frame).overflow !== 'hidden') return;
        frame.classList.add('is-parallax');
        gsap.fromTo(frame, { '--py': '0%' }, {
          '--py': '-12%', ease: 'none',
          scrollTrigger: { trigger: frame, start: 'top bottom', end: 'bottom top', scrub: true },
        });
      });

      // Large panels grow into place as they scroll in (agriculture CTA effect).
      root.querySelectorAll(SCRUB_PANELS).forEach((wrap) => {
        gsap.fromTo(wrap, { scale: 0.94 }, {
          scale: 1, ease: 'none',
          scrollTrigger: { trigger: wrap, start: 'top bottom', end: 'top 45%', scrub: true },
        });
      });

      return () => {
        root.classList.remove('has-scroll-fx');
        root.querySelectorAll('.is-parallax').forEach((el) => el.classList.remove('is-parallax', 'is-parallax--hero'));
      };
    });
    return () => mm.revert();
  }, { scope: ref });
  return <div className={`in-page ${className}`} ref={ref}>{children}</div>;
}
InnerPage.propTypes = { children: PropTypes.node, className: PropTypes.string };

/* ------------------------------------------------------------------ */
/* Demo form                                                           */
/* ------------------------------------------------------------------ */
export function DemoForm({ title = DF.title }) {
  const uid = useId();
  const [state, setState] = useState('idle'); // idle | sending | done | error

  async function onSubmit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    if (!form.reportValidity()) return;
    const data = Object.fromEntries(new FormData(form));
    setState('sending');
    try {
      if (DF.endpoint) {
        const res = await fetch(DF.endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) });
        if (!res.ok) throw new Error(String(res.status));
      }
      setState('done');
    } catch {
      setState('error');
    }
  }

  const field = (name, label, props = {}) => (
    <label className="in-field" htmlFor={`${uid}-${name}`}>
      <span className="sr-only">{label}</span>
      <input id={`${uid}-${name}`} name={name} placeholder={label} required autoComplete={props.autoComplete} type={props.type || 'text'} />
    </label>
  );

  return (
    <div className="in-form" data-reveal="">
      <div className="in-form__head">
        <h2 className="in-form__title">{title}</h2>
        <span className="in-form__bar" aria-hidden="true" />
      </div>
      {state === 'done' ? (
        <div className="in-form__done" role="status">
          <span className="in-form__done-icon" aria-hidden="true"><Check size={22} /></span>
          <div>
            <p className="in-form__done-title">{DF.thanks.title}</p>
            <p>{DF.thanks.text}</p>
          </div>
        </div>
      ) : (
        <form className="in-form__body" onSubmit={onSubmit} noValidate>
          <div className="in-form__row in-form__row--4">
            {field('name', 'Name*', { autoComplete: 'name' })}
            {field('email', 'Email*', { type: 'email', autoComplete: 'email' })}
            {field('company', 'Company*', { autoComplete: 'organization' })}
            {field('phone', 'Phone*', { type: 'tel', autoComplete: 'tel' })}
          </div>
          <div className="in-form__row in-form__row--3">
            <label className="in-field in-field--select" htmlFor={`${uid}-interest`}>
              <span className="sr-only">Area of interest</span>
              <select id={`${uid}-interest`} name="interest" defaultValue="">
                <option value="">—Please choose an option—</option>
                {DF.interests.map((o) => <option key={o} value={o}>{o}</option>)}
              </select>
              <ChevronDown size={16} aria-hidden="true" />
            </label>
            {field('requirements', 'Requirements*')}
            <Button as="button" type="submit" className="in-form__submit" disabled={state === 'sending'}>
              {state === 'sending' ? 'Sending…' : DF.submit}
            </Button>
          </div>
          <label className="in-form__consent">
            <input type="checkbox" name="consent" value="yes" />
            <span>{DF.consent}</span>
          </label>
          <p className="in-form__legal">{DF.legal}</p>
          {state === 'error' && <p className="in-form__error" role="alert">Something went wrong. Please try again or email us.</p>}
        </form>
      )}
    </div>
  );
}
DemoForm.propTypes = { title: PropTypes.string };

/* ------------------------------------------------------------------ */
/* Hero: copy left · image right · demo form overlapping the bottom    */
/* ------------------------------------------------------------------ */
/**
 * title: accent parts. text: string or array of paragraphs.
 * children: extra copy-column content (buttons, bullet lists…).
 * visual: replaces the default rounded photo.
 */
export function InnerHero({ title, text, image, imageAlt = '', children, visual, eyebrow, below, form = true, className = '' }) {
  const ref = useSectionReveal();
  const paras = Array.isArray(text) ? text : text ? [text] : [];
  return (
    <section className={`in-hero ${form ? '' : 'in-hero--noform'} ${className}`} ref={ref} aria-labelledby="in-hero-title">
      <div className="in-hero__stage">
        <div className="in-wrap in-hero__grid">
          <div className="in-hero__copy">
            {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
            <AccentTitle as="h1" id="in-hero-title" parts={title} className="in-hero__title" />
            {paras.map((p) => <p className="in-hero__text" key={p.slice(0, 24)} data-reveal="">{p}</p>)}
            {children}
          </div>
          <div className="in-hero__visual">
            {visual || (
              <div className="in-hero__photo" data-reveal-image="">
                <img src={image} alt={imageAlt} fetchpriority="high" />
              </div>
            )}
          </div>
        </div>
      </div>
      {form && (
        <div className="in-wrap in-hero__form">
          <DemoForm />
          {below}
        </div>
      )}
    </section>
  );
}
InnerHero.propTypes = {
  title: partsShape.isRequired, text: PropTypes.oneOfType([PropTypes.string, PropTypes.arrayOf(PropTypes.string)]),
  image: PropTypes.string, imageAlt: PropTypes.string, children: PropTypes.node, visual: PropTypes.node,
  eyebrow: PropTypes.node, below: PropTypes.node, form: PropTypes.bool, className: PropTypes.string,
};

/* ------------------------------------------------------------------ */
/* Case studies carousel                                               */
/* ------------------------------------------------------------------ */
export function CaseStudies({ title = CS.title, eyebrow = CS.eyebrow, items = CS.items }) {
  const ref = useSectionReveal();
  const c = useCarousel(items.length);
  return (
    <section className="in-cases" ref={ref} aria-labelledby="in-cases-title" aria-roledescription="carousel">
      <div className="in-wrap">
        <SectionHead
          eyebrow={eyebrow} title={title} id="in-cases-title"
          aside={(
            <div className="in-cases__controls" data-reveal="">
              <TextLink href={CS.cta.href}>{CS.cta.label}</TextLink>
              <button type="button" className="in-arrow" onClick={c.prev} disabled={c.edges.start} aria-label="Previous case study">‹</button>
              <button type="button" className="in-arrow in-arrow--dark" onClick={c.next} disabled={c.edges.end} aria-label="Next case study">›</button>
            </div>
          )}
        />
      </div>
      <ul className="in-cases__track bleed-track in-bleed" ref={c.track} tabIndex={0} onKeyDown={c.onKeyDown} aria-label="Case studies" data-reveal-group="">
        {items.map((it, i) => (
          <li key={it.id} className={`in-case${i === c.index ? ' is-current' : ''}`} aria-roledescription="slide" aria-label={`${i + 1} of ${items.length}`}>
            <div className="in-case__media"><img src={it.image} alt="" loading="lazy" /></div>
            <div className="in-case__body">
              <ul className="in-case__tags">{it.tags.map((t) => <li key={t}>{t}</li>)}</ul>
              <h3 className="in-case__title">{it.title}</h3>
              <p className="in-case__text">{it.text}</p>
              <TextLink href={it.href} className="in-case__link">view case study<span className="sr-only">: {it.title}</span></TextLink>
            </div>
          </li>
        ))}
      </ul>
      <div className="in-wrap">
        <div className="in-progress" role="tablist" aria-label="Choose case study">
          {items.slice(0, c.pages).map((it, i) => (
            <button key={it.id} type="button" role="tab" aria-selected={i === c.index} aria-label={`Show ${it.title}`} className={i === c.index ? 'is-on' : ''} onClick={() => c.goTo(i)} />
          ))}
        </div>
      </div>
    </section>
  );
}
CaseStudies.propTypes = { title: partsShape, eyebrow: PropTypes.node, items: PropTypes.array };

/* ------------------------------------------------------------------ */
/* Explore more solutions (connecting pages)                           */
/* ------------------------------------------------------------------ */
export function ExploreSolutions({ current }) {
  const ref = useSectionReveal();
  const items = SOLUTION_PAGES.filter((p) => p.id !== current && !p.hideInExplore).slice(0, 6);
  return (
    <section className="in-explore" ref={ref} aria-labelledby="in-explore-title">
      <div className="in-wrap">
        <SectionHead eyebrow={EX.eyebrow} title={EX.title} id="in-explore-title" aside={<div data-reveal=""><TextLink href={EX.cta.href}>{EX.cta.label}</TextLink></div>} />
        <ul className="in-explore__grid" data-reveal-group="">
          {items.map((p) => (
            <li key={p.id}>
              <a className="in-sol" href={p.href}>
                <span className="in-sol__media"><img src={p.image} alt="" loading="lazy" /></span>
                <span className="in-sol__body">
                  <span className="in-sol__row">
                    <span className="in-sol__title">{p.title}</span>
                    <span className="in-sol__arrow" aria-hidden="true"><ArrowRight size={20} /></span>
                  </span>
                  <span className="in-sol__text">{p.excerpt}</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
ExploreSolutions.propTypes = { current: PropTypes.string };

/* ------------------------------------------------------------------ */
/* Media & Whitepaper                                                  */
/* ------------------------------------------------------------------ */
/* ------------------------------------------------------------------ */
/* Customers — two opposing logo marquees (Agricultural Value Chain)   */
/* ------------------------------------------------------------------ */
export function Customers({ title = 'Customers' }) {
  const ref = useSectionReveal();
  const uid = useId();
  const logos = trustedBrands.logos;
  const half = Math.ceil(logos.length / 2); // second row starts mid-list so the rows don't mirror
  const tile = (logo, dup) => (
    <div className="logo-tile"><img src={logo.src} alt={dup ? '' : logo.name} loading="lazy" width="126" height="100" /></div>
  );
  return (
    <section className="in-sec in-sec--cream brands in-customers" ref={ref} aria-labelledby={`${uid}-t`}>
      <div className="in-wrap"><SectionHead title={title} id={`${uid}-t`} center /></div>
      <div className="in-customers__rows" data-reveal="">
        <Marquee label="Customer logos" items={logos} speed={40} renderItem={tile} />
        <Marquee label="More customer logos" items={[...logos.slice(half), ...logos.slice(0, half)]} speed={40} reverse renderItem={tile} />
      </div>
    </section>
  );
}

export function MediaWhitepaper() {
  const ref = useSectionReveal();
  const { story, whitepaper: wp } = MW;
  return (
    <section className="in-media" ref={ref} aria-label="Media and whitepaper">
      <div className="in-wrap in-media__grid" data-reveal-group="">
        <article className="in-media__story">
          <p className="in-media__quote">{story.text}</p>
          <a className="in-media__link" href={story.cta.href}>{story.cta.label} <ArrowRight size={20} /></a>
        </article>
        <article className="in-media__wp">
          <div className="in-media__wp-copy">
            <p className="in-media__wp-text">{wp.text}</p>
            <Button href={wp.cta.href} variant="outline-dark">{wp.cta.label}</Button>
          </div>
          <div className="in-media__cover" aria-hidden="true">
            <span className="in-media__cover-brand">{wp.cover.brand}</span>
            <span className="in-media__cover-title">{wp.cover.title}</span>
            <span className="in-media__cover-sub">{wp.cover.sub}</span>
            <span className="in-media__cover-bar" />
          </div>
        </article>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* FAQ accordion                                                       */
/* ------------------------------------------------------------------ */
/** items: [{ q, a }] — `a` may be a string or an array of paragraphs. */
export function Faq({ eyebrow, title = ['Frequently Asked ', 'Questions'], text, items, aside, split = true, className = '' }) {
  const ref = useSectionReveal();
  const uid = useId();
  const [open, setOpen] = useState(0);
  return (
    <section className={`in-faq${split ? ' in-faq--split' : ''} ${className}`} ref={ref} aria-labelledby={`${uid}-t`}>
      <div className="in-wrap in-faq__grid">
        <div className="in-faq__intro">
          <SectionHead eyebrow={eyebrow} title={title} id={`${uid}-t`} />
          {text && <p className="in-faq__text" data-reveal="">{text}</p>}
          {aside}
        </div>
        {(split ? [items.slice(0, Math.ceil(items.length / 2)), items.slice(Math.ceil(items.length / 2))] : [items]).map((group, gi, groups) => (
          <ul key={gi} className="in-faq__list" data-reveal-group="">
            {group.map((it, j) => {
              const i = groups.slice(0, gi).reduce((n, g) => n + g.length, 0) + j;
              const isOpen = open === i;
              const answers = Array.isArray(it.a) ? it.a : [it.a];
              return (
                <li key={it.q} className={`in-faq__item${isOpen ? ' is-open' : ''}`}>
                  <h3>
                    <button type="button" id={`${uid}-q${i}`} aria-expanded={isOpen} aria-controls={`${uid}-a${i}`} onClick={() => setOpen(isOpen ? -1 : i)}>
                      <span>{it.q}</span>
                      <span className="in-faq__icon" aria-hidden="true" />
                    </button>
                  </h3>
                  <div className="in-faq__panel" id={`${uid}-a${i}`} role="region" aria-labelledby={`${uid}-q${i}`} hidden={!isOpen}>
                    {answers.map((a) => <p key={a.slice(0, 24)}>{a}</p>)}
                  </div>
                </li>
              );
            })}
          </ul>
        ))}
      </div>
    </section>
  );
}
Faq.propTypes = {
  eyebrow: PropTypes.node, title: partsShape, text: PropTypes.node, aside: PropTypes.node, split: PropTypes.bool, className: PropTypes.string,
  items: PropTypes.arrayOf(PropTypes.shape({ q: PropTypes.string, a: PropTypes.oneOfType([PropTypes.string, PropTypes.arrayOf(PropTypes.string)]) })).isRequired,
};

/* ------------------------------------------------------------------ */
/* Video poster → lightbox                                             */
/* ------------------------------------------------------------------ */
/** Rounded poster with a lime play button; opens the shared VideoModal. */
export function InnerVideo({ poster, youtubeId, title, className = '' }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button type="button" className={`in-video ${className}`} onClick={() => setOpen(true)} data-reveal-image="">
        <img src={poster} alt="" loading="lazy" />
        <span className="in-video__play" aria-hidden="true"><Play size={34} fill="currentColor" /></span>
        <span className="sr-only">Play video: {title}</span>
      </button>
      <VideoModal open={open} onClose={() => setOpen(false)} youtubeId={youtubeId} title={title} />
    </>
  );
}
InnerVideo.propTypes = { poster: PropTypes.string.isRequired, youtubeId: PropTypes.string, title: PropTypes.string.isRequired, className: PropTypes.string };
