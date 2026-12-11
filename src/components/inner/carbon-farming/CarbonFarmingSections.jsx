/* Page-specific sections for /carbon-farming (CarbonTrace). */
import useSectionReveal from '../../../hooks/useSectionReveal.js';
import Button from '../../ui/Button.jsx';
import { AccentTitle, SectionHead } from '../InnerShared.jsx';
import { Icon } from '../icons.jsx';
import {
  hero as HE, standards as ST, stakeholders as SH, nbs as NB, dataGap as DG, audience as AU,
  lifecycle as LC, dashboard as DB, why as WY, satellite as SA, closing as CL,
} from '../../../data/inner/carbonFarming.js';

const pad = (n) => String(n).padStart(2, '0');

/* ---------- Hero pieces (rendered inside the shared InnerHero) ---------- */
export function HeroTag() {
  return (
    <>
      <span>{HE.tag}</span>
      <span className="cf-tag__rule" aria-hidden="true" />
      <span className="cf-tag__note">{HE.tagNote}</span>
    </>
  );
}

export function HeroCopy() {
  return (
    <>
      <p className="cf-hero__sub" data-reveal=""><span>{HE.sub[0]}</span>{HE.sub[1]}</p>
      <p className="in-hero__text" data-reveal="">{HE.text[0]}</p>
      <p className="in-hero__text cf-hero__text2" data-reveal="">{HE.text[1]}</p>
      <p className="cf-principle" data-reveal="">
        <Icon name="ShieldCheck" size={22} />
        <span><strong>{HE.principle.lead}</strong>{HE.principle.text}</span>
      </p>
    </>
  );
}

export function HeroVisual() {
  return (
    <div className="in-hero__photo cf-hero__photo" data-reveal-image="">
      <img src={HE.image} alt={HE.imageAlt} fetchpriority="high" />
      <ul className="cf-why" aria-label="Why carbon MRV">
        {HE.why.map((w) => (
          <li key={w.title} className="cf-why__card">
            <span className="cf-why__ico"><Icon name={w.icon} size={22} /></span>
            <span>
              <strong>{w.title}</strong>
              <span>{w.text}</span>
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Standards() {
  return (
    <div className="cf-std" data-reveal="">
      <p className="cf-std__label"><span>{ST.label[0]}</span><span>{ST.label[1]}</span></p>
      <ul className="cf-std__list">
        {ST.items.map((s) => (
          <li key={s.title}>
            {s.mark ? <span className="cf-std__mark">{s.mark}</span> : <span className="cf-std__ico"><Icon name={s.icon} size={20} /></span>}
            <span className="cf-std__t">
              <strong>{s.title}</strong>
              <span>{s.text}</span>
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ---------- Bring all stakeholders ---------- */
export function Stakeholders() {
  const ref = useSectionReveal();
  return (
    <section className="in-sec in-sec--cream" ref={ref} aria-labelledby="cf-sh-title">
      <div className="in-wrap">
        <SectionHead title={SH.title} id="cf-sh-title" className="cf-head-narrow" />
        <ul className="cf-grid4" data-reveal-group="">
          {SH.items.map((it, i) => (
            <li key={it.title} className="in-feat">
              <div className="in-feat__top">
                <span className="in-ico cf-ico56"><Icon name={it.icon} size={26} /></span>
                <span className="in-num">{pad(i + 1)}</span>
              </div>
              <h3 className="in-feat__title cf-feat__title">{it.title}</h3>
              <p className="in-feat__text">{it.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ---------- Nature-Based Solutions MRV pipeline ---------- */
function InputPill({ input }) {
  return <li className="cf-pill"><Icon name={input.icon} size={14} />{input.label}</li>;
}

export function NbsMrv() {
  const ref = useSectionReveal();
  return (
    <section className="in-sec in-sec--cream cf-nbs" ref={ref} aria-labelledby="cf-nbs-title">
      <div className="in-wrap cf-nbs__grid">
        <div className="cf-nbs__intro">
          <p className="in-eyebrow" data-reveal="">{NB.eyebrow}</p>
          <AccentTitle id="cf-nbs-title" parts={NB.title} className="in-h2 cf-h2-56" />
          <p className="cf-nbs__text" data-reveal="">{NB.text}</p>
          <ul className="cf-legend" data-reveal="">
            {NB.inputs.map((x) => (
              <li key={x.label}>
                <span className="in-ico cf-ico40"><Icon name={x.icon} size={20} /></span>
                <span><strong>{x.label}</strong><span>{x.note}</span></span>
              </li>
            ))}
          </ul>
          <p className="cf-dotnote" data-reveal="">{NB.note}</p>
        </div>
        <div className="cf-pipe">
          <ol className="cf-pipe__cols" data-reveal-group="">
            {NB.steps.map((s, i) => (
              <li key={s.title} className={`cf-col${s.dark ? ' cf-col--dark' : ''}`}>
                <span className="cf-col__rail" aria-hidden="true"><span className="cf-col__dot">{i + 1}</span></span>
                <div className="cf-col__card">
                  <div className="cf-col__step">
                    <span className="cf-col__ico"><Icon name={s.icon} size={22} /></span>
                    <h3>{s.title}</h3>
                    <p>{s.text}</p>
                  </div>
                  <div className="cf-col__inputs">
                    <p className="cf-col__label">Data inputs</p>
                    <ul>{s.inputs.map((x) => <InputPill key={x.label} input={x} />)}</ul>
                  </div>
                  <div className="cf-col__ms">
                    <p className="cf-col__label">MRV Journey</p>
                    <h4>{s.milestone}</h4>
                    <p>{s.milestoneText}</p>
                  </div>
                  <div className="cf-col__kpi">
                    <span>{s.kpi}</span>
                    <strong>{s.value}</strong>
                  </div>
                </div>
              </li>
            ))}
          </ol>
          <p className="cf-pipe__foot" data-reveal=""><Icon name="Route" size={18} />{NB.footer}</p>
        </div>
      </div>
    </section>
  );
}

/* ---------- carbonTrace meets the data gap (dark) ---------- */
export function DataGap() {
  const ref = useSectionReveal();
  return (
    <section className="in-sec in-sec--night cf-gap" ref={ref} aria-labelledby="cf-gap-title">
      <div className="in-wrap cf-gap__grid">
        <div className="cf-gap__photo" data-reveal-image="">
          <img src={DG.image} alt={DG.imageAlt} loading="lazy" />
        </div>
        <div className="cf-gap__copy">
          <AccentTitle id="cf-gap-title" parts={DG.title} className="in-h2 in-h2--dark" />
          <p className="cf-gap__lead" data-reveal="">{DG.lead}</p>
          <ol className="cf-gap__list" data-reveal-group="">
            {DG.practices.map((p, i) => (
              <li key={p.text}>
                <span className="in-num">{pad(i + 1)}</span>
                <span className="cf-gap__ico"><Icon name={p.icon} size={20} /></span>
                <span>{p.text}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

/* ---------- Who needs CarbonTrace ---------- */
export function Audience() {
  const ref = useSectionReveal();
  return (
    <section className="in-sec" ref={ref} aria-labelledby="cf-au-title">
      <div className="in-wrap">
        <SectionHead title={AU.title} id="cf-au-title" />
        <ul className="cf-aud" data-reveal-group="">
          {AU.items.map((a) => (
            <li key={a.title} className="cf-aud__card">
              <div className="cf-aud__photo"><img src={a.image} alt={a.imageAlt} loading="lazy" /></div>
              <div className="cf-aud__body">
                <h3>{a.title}</h3>
                <p>{a.text}<span>{a.accent}</span></p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ---------- Lifecycle + dashboard mock ---------- */
function Dashboard() {
  const max = DB.chart.max;
  return (
    <div className="cf-dash" data-reveal="" role="img" aria-label={`${DB.title} — illustrative sample data`}>
      <aside className="cf-dash__side" aria-hidden="true">
        <p className="cf-dash__logo"><Icon name="Sprout" size={22} />CarbonTrace</p>
        <ul>
          {DB.nav.map((n) => <li key={n.label} className={n.on ? 'is-on' : ''}><Icon name={n.icon} size={18} />{n.label}</li>)}
        </ul>
      </aside>
      <div className="cf-dash__main" aria-hidden="true">
        <div className="cf-dash__top">
          <div>
            <p className="cf-dash__project">{DB.project}</p>
            <p className="cf-dash__synced">{DB.synced}</p>
          </div>
          <div className="cf-dash__actions">
            <span className="cf-chip">{DB.actions[0]}</span>
            <span className="cf-chip cf-chip--dark">{DB.actions[1]}</span>
          </div>
        </div>
        <div className="cf-dash__card cf-stages">
          {DB.stages.map((s) => (
            <div key={s.label} className={`cf-stage cf-stage--${s.state || 'todo'}`}>
              <span className="cf-stage__bar" />
              <span className="cf-stage__label">
                {s.state === 'done' && <Icon name="Check" size={14} />}
                {s.state === 'active' && <Icon name="Activity" size={14} />}
                {s.label}
              </span>
            </div>
          ))}
        </div>
        <div className="cf-kpis">
          {DB.kpis.map((k) => (
            <div key={k.label} className={`cf-dash__card cf-kpi${k.dark ? ' cf-kpi--dark' : ''}`}>
              <span>{k.label}</span>
              <strong>{k.value}</strong>
              <small>{k.note}</small>
            </div>
          ))}
        </div>
        <div className="cf-dash__lower">
          <div className="cf-dash__card cf-chart">
            <div className="cf-chart__head">
              <p>{DB.chart.title}</p>
              <span className="cf-legend-chips">
                <span className="cf-chip cf-chip--pale"><i className="cf-dot cf-dot--pale" />Estimated</span>
                <span className="cf-chip cf-chip--pale"><i className="cf-dot cf-dot--ok" />Verified</span>
              </span>
            </div>
            <div className="cf-chart__bars">
              {DB.chart.bars.map(([q, est, ver], i) => (
                <div key={i} className="cf-chart__col">
                  <div className="cf-chart__pair">
                    <span className="cf-bar cf-bar--est" style={{ '--h': est / max }} />
                    <span className={`cf-bar ${ver ? 'cf-bar--ver' : 'cf-bar--none'}`} style={{ '--h': ver / max }} />
                  </div>
                  <span>{q}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="cf-dash__card cf-batches">
            <p className="cf-batches__title">Credit batches</p>
            <ul>
              {DB.batches.map((b) => (
                <li key={b.id}>
                  <span className="cf-batches__who"><strong>{b.id}</strong><span>{b.who}</span></span>
                  <span className="cf-batches__t">{b.t}</span>
                  <span className="cf-chip cf-chip--cream"><i className={`cf-dot cf-dot--${b.tone}`} />{b.status}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

export function Lifecycle() {
  const ref = useSectionReveal();
  return (
    <section className="in-sec in-sec--cream cf-life" ref={ref} aria-labelledby="cf-life-title">
      <div className="in-wrap">
        <SectionHead eyebrow={LC.eyebrow} title={LC.title} text={LC.text} id="cf-life-title" className="cf-life__head" />
        <ol className="cf-journey" data-reveal-group="">
          {LC.steps.map((s, i) => (
            <li key={s.title} className={`cf-jstep${s.dark ? ' cf-jstep--dark' : ''}`}>
              <div className="cf-jstep__top">
                <span className={`in-ico cf-ico56${s.dark ? ' in-ico--lime' : ''}`}><Icon name={s.icon} size={26} /></span>
                <span className="cf-jstep__n">{i + 1}</span>
              </div>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
        <div className="cf-drops" aria-hidden="true">{LC.steps.map((s) => <span key={s.title} />)}</div>
        <div className="cf-platform" data-reveal="">
          <p className="cf-platform__head">
            <span className="in-ico in-ico--lime cf-ico52"><Icon name="Sprout" size={26} /></span>
            <span><strong>{LC.platform[0]}</strong>{LC.platform[1]}</span>
          </p>
          <ul className="cf-platform__caps">
            {LC.steps.map((s) => <li key={s.cap}><Icon name="Check" size={16} />{s.cap}</li>)}
          </ul>
        </div>

        <div className="cf-dash-head">
          <div>
            <h3 className="cf-dash-head__title" data-reveal="">{DB.title}</h3>
            <p className="cf-dash-head__text" data-reveal="">{DB.text}</p>
          </div>
          <span className="cf-chip" data-reveal=""><i className="cf-dot cf-dot--warn" />{DB.chip}</span>
        </div>
        <Dashboard />
      </div>
    </section>
  );
}

/* ---------- Why CarbonTrace (lime) ---------- */
export function WhyCarbonTrace() {
  const ref = useSectionReveal();
  return (
    <section className="in-sec cf-whyct" ref={ref} aria-labelledby="cf-why-title">
      <div className="in-wrap">
        <SectionHead title={WY.title} text={WY.text} id="cf-why-title" className="cf-whyct__head" />
        <ul className="cf-whyct__grid" data-reveal-group="">
          {WY.items.map((it) => (
            <li key={it.title} className={`cf-reason${it.dark ? ' cf-reason--dark' : ''}`}>
              <span className="cf-reason__ico"><Icon name={it.icon} size={28} /></span>
              <h3>{it.title}</h3>
              <p>{it.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ---------- Satellite SOC ---------- */
export function Satellite() {
  const ref = useSectionReveal();
  return (
    <section className="in-sec" ref={ref} aria-labelledby="cf-sat-title">
      <div className="in-wrap cf-sat">
        <div className="cf-sat__copy">
          <AccentTitle id="cf-sat-title" parts={SA.title} className="in-h2 cf-h2-56" />
          {SA.paragraphs.map((p) => <p key={p.slice(0, 20)} data-reveal="">{p}</p>)}
        </div>
        <div className="cf-sat__visual" data-reveal-image="">
          <img src={SA.image} alt={SA.imageAlt} loading="lazy" />
          <span className="cf-sat__plot" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}

/* ---------- Closing CTA ---------- */
export function ClosingCta() {
  const ref = useSectionReveal();
  return (
    <section className="cf-closing" ref={ref} aria-label="Get in touch">
      <div className="in-wrap">
        <div className="cf-closing__panel" data-reveal="">
          <div className="cf-closing__photo"><img src={CL.image} alt="" loading="lazy" /></div>
          <div className="cf-closing__copy">
            <Icon name={CL.icon} size={44} className="cf-closing__icon" />
            <p className="cf-closing__text">{CL.text[0]}<span>{CL.text[1]}</span>{CL.text[2]}</p>
            <Button href={CL.cta.href} variant="forest">{CL.cta.label}</Button>
          </div>
        </div>
      </div>
    </section>
  );
}
