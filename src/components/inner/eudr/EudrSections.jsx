/* Page-specific sections for /eudr-compliant-software. */
import { Fragment } from 'react';
import useSectionReveal from '../../../hooks/useSectionReveal.js';
import Button from '../../ui/Button.jsx';
import { AccentTitle, SectionHead } from '../InnerShared.jsx';
import { Icon } from '../icons.jsx';
import {
  hero as HE, commodities as CO, dds as DD, whatIs as WI, supports as SU, platform as PL, why as WY, coverage as CV, certificates as CE,
} from '../../../data/inner/eudr.js';

const pad = (n) => String(n).padStart(2, '0');

/* ---------- Hero extras (inside InnerHero copy column) ---------- */
export function HeroExtras() {
  return (
    <div className="eu-hero__extra" data-reveal="">
      <p className="eu-hero__label">{HE.commoditiesLabel}</p>
      <ul className="eu-chips">
        {HE.commodities.map((c) => (
          <li key={c.label}><span><Icon name={c.icon} size={15} /></span>{c.label}</li>
        ))}
      </ul>
      <p className="eu-ddsline">
        <span className="eu-ddsline__ico"><Icon name="BadgeCheck" size={18} /></span>
        <span>{HE.dds[0]}<strong>{HE.dds[1]}</strong>{HE.dds[2]}</span>
      </p>
    </div>
  );
}

/* ---------- Supported commodities ---------- */
export function Commodities() {
  const ref = useSectionReveal();
  return (
    <section className="in-sec in-sec--cream" ref={ref} aria-labelledby="eu-co-title">
      <div className="in-wrap">
        <SectionHead eyebrow={CO.eyebrow} title={CO.title} text={CO.text} id="eu-co-title" className="eu-head" />
        <ul className="eu-comm" data-reveal-group="">
          {CO.items.map((c) => (
            <li key={c.title} className="eu-comm__card">
              <div className="eu-comm__head">
                <span className="eu-ico56"><Icon name={c.icon} size={26} /></span>
                <h3>{c.title}</h3>
              </div>
              <ul className="eu-ticks">
                {c.caps.map((t) => <li key={t}><span><Icon name="Check" size={12} /></span>{t}</li>)}
              </ul>
            </li>
          ))}
          <li className="eu-comm__cta">
            <span className="eu-ico56 eu-ico56--lime"><Icon name="BadgeCheck" size={26} /></span>
            <h3>{CO.cta.title}</h3>
            <p>{CO.cta.text}</p>
            <Button href={CO.cta.href} className="eu-btn-sm">{CO.cta.label}</Button>
          </li>
        </ul>
      </div>
    </section>
  );
}

/* ---------- DDS: farm → exporter → TRACES (dark) ---------- */
export function DdsFlow() {
  const ref = useSectionReveal();
  const P = DD.pack;
  return (
    <section className="in-sec in-sec--night eu-dds" ref={ref} aria-labelledby="eu-dds-title">
      <div className="in-wrap">
        <SectionHead eyebrow={DD.eyebrow} title={DD.title} text={DD.text} id="eu-dds-title" dark className="eu-head eu-head--dark" />
        <ol className="eu-actors" data-reveal="">
          {DD.actors.map((a, i) => (
            <Fragment key={a.title}>
              {i > 0 && (
                <li className="eu-actors__link" aria-hidden="true">
                  <span>{DD.links[i - 1]}</span>
                  <i><Icon name="ArrowRight" size={20} /></i>
                </li>
              )}
              <li className={`eu-actor${a.on ? ' is-on' : ''}`}>
                <span className="eu-actor__ico"><Icon name={a.icon} size={24} /></span>
                <span><strong>{a.title}</strong><span>{a.text}</span></span>
              </li>
            </Fragment>
          ))}
        </ol>
        <div className="eu-dds__grid">
          <ol className="eu-dsteps" data-reveal-group="">
            {DD.steps.map((s, i) => (
              <li key={s.title} className={s.on ? 'is-on' : ''}>
                <span className="eu-dsteps__n">{i + 1}</span>
                <div>
                  <h3><Icon name={s.icon} size={20} />{s.title}</h3>
                  <p>{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
          <div className="eu-pack" data-reveal="" role="img" aria-label="Example DDS package — illustrative sample data">
            <div className="eu-pack__head" aria-hidden="true">
              <div><p className="eu-pack__title">{P.title}</p><p className="eu-pack__sub">{P.sub}</p></div>
              <span className="eu-chip eu-chip--lime">{P.status}</span>
            </div>
            <div className="eu-pack__map" aria-hidden="true">
              <img src={P.map} alt="" loading="lazy" />
              <span className="eu-chip eu-chip--dark">{P.mapChip}</span>
            </div>
            <dl className="eu-pack__rows" aria-hidden="true">
              {P.rows.map((r) => (
                <div key={r.k}>
                  <dt>{r.k}</dt>
                  <dd>{r.chip ? <span className="eu-chip eu-chip--pale"><i className="eu-dot" />{r.chip}</span> : r.v}</dd>
                </div>
              ))}
            </dl>
            <div className="eu-pack__actions" aria-hidden="true">
              <span>{P.actions[0]}</span>
              <span className="is-dark">{P.actions[1]}</span>
            </div>
            <p className="eu-note">{P.note}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- What is EUDR ---------- */
export function WhatIs() {
  const ref = useSectionReveal();
  return (
    <section className="in-sec" ref={ref} aria-labelledby="eu-wi-title">
      <div className="in-wrap eu-wi">
        <div className="eu-wi__copy">
          <AccentTitle id="eu-wi-title" parts={WI.title} className="in-h2 eu-h2-56" />
          <p data-reveal="">{WI.text}</p>
        </div>
        <div className="eu-wi__visual">
          <div className="eu-wi__photo" data-reveal-image=""><img src={WI.image} alt={WI.imageAlt} loading="lazy" /></div>
          <p className="eu-wi__date" data-reveal="">{WI.date}</p>
        </div>
      </div>
    </section>
  );
}

/* ---------- How SourceTrace supports (workflow board) ---------- */
export function Supports() {
  const ref = useSectionReveal();
  let n = 0;
  return (
    <section className="in-sec in-sec--cream" ref={ref} aria-labelledby="eu-su-title">
      <div className="in-wrap">
        <SectionHead title={SU.title} text={SU.text} id="eu-su-title" className="eu-head eu-head--wide" />
        <div className="eu-board" data-reveal="">
          {SU.phases.map((ph, pi) => (
            <Fragment key={ph.title}>
              {pi > 0 && <span className="eu-board__next" aria-hidden="true"><Icon name="ArrowRight" size={20} /></span>}
              <div className={`eu-phase${ph.on ? ' is-on' : ''}`}>
                <div className="eu-phase__head">
                  <h3>{ph.title}</h3>
                  <span>{ph.who}</span>
                </div>
                <ol>
                  {ph.steps.map((s, si) => {
                    n += 1;
                    return (
                      <Fragment key={s.label}>
                        {si > 0 && <li className="eu-phase__down" aria-hidden="true"><Icon name="ArrowDown" size={18} /></li>}
                        <li className={`eu-wstep${s.on ? ' is-on' : ''}`}>
                          <span className="eu-wstep__n">{pad(n)}</span>
                          <span className="eu-wstep__t">{s.label}</span>
                          <Icon name={s.icon} size={22} />
                        </li>
                      </Fragment>
                    );
                  })}
                </ol>
              </div>
            </Fragment>
          ))}
        </div>
        <div className="eu-notes" data-reveal-group="">
          {SU.notes.map((t) => <p key={t.slice(0, 20)}>{t}</p>)}
        </div>
      </div>
    </section>
  );
}

/* ---------- One Platform. All the Tech. (dark case study) ---------- */
function Kv({ rows }) {
  return (
    <dl className="eu-kv">
      {rows.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
    </dl>
  );
}

export function PlatformTech() {
  const ref = useSectionReveal();
  const { qr, check, api } = PL;
  return (
    <section className="in-sec in-sec--night eu-plat" ref={ref} aria-labelledby="eu-pl-title">
      <div className="in-wrap">
        <SectionHead title={PL.title} id="eu-pl-title" dark center />
        <div className="eu-case">
          <div className="eu-case__head">
            <div>
              <span className="eu-chip eu-chip--lime" data-reveal=""><i className="eu-dot eu-dot--dark" />{PL.chip}</span>
              <AccentTitle as="h3" parts={PL.caseTitle} className="eu-case__title" />
            </div>
            <p data-reveal="">{PL.caseText}</p>
          </div>
          <ol className="eu-csteps" data-reveal-group="">
            {PL.steps.map((s, i) => (
              <li key={s.title} className={s.on ? 'is-on' : ''}>
                <div className="eu-csteps__top">
                  <span className="eu-csteps__ico"><Icon name={s.icon} size={22} /></span>
                  <span className="eu-csteps__n">{pad(i + 1)}</span>
                </div>
                <h4>{s.title}</h4>
                <p>{s.text}</p>
              </li>
            ))}
          </ol>
          <div className="eu-panels" data-reveal-group="">
            <div className="eu-panel eu-panel--cream">
              <h4>{qr.title}</h4>
              <p className="eu-panel__text">{qr.text}</p>
              <div className="eu-qrflow" aria-hidden="true">
                <div className="eu-qrflow__scan">
                  <span className="eu-qrflow__qr"><Icon name="QrCode" size={110} strokeWidth={1.4} /></span>
                  <span>Batch QR</span>
                </div>
                <Icon name="ArrowRight" size={22} className="eu-qrflow__arrow" />
                <div className="eu-phone">
                  <p className="eu-phone__title">Batch details</p>
                  <Kv rows={qr.batch} />
                  <div className="eu-kv__row"><span>Regional risk</span><span className="eu-chip eu-chip--pale"><i className="eu-dot" />Low</span></div>
                  <p className="eu-phone__sub">Farmers in batch</p>
                  {qr.farmers.map((f) => <span key={f} className="eu-phone__tag">{f}</span>)}
                </div>
                <Icon name="ArrowRight" size={22} className="eu-qrflow__arrow" />
                <div className="eu-phone">
                  <p className="eu-phone__title">Farmer traceability report</p>
                  <Kv rows={qr.farmer} />
                  <div className="eu-kv__row"><span>Deforestation risk</span><span className="eu-chip eu-chip--pale"><i className="eu-dot" />Low</span></div>
                  <span className="eu-phone__cert"><Icon name="BadgeCheck" size={16} />EUDR Certificate (PDF)</span>
                </div>
              </div>
              <p className="eu-note">{PL.note}</p>
            </div>
            <div className="eu-panel">
              <div className="eu-panel__head">
                <h4>{check.title}</h4>
                <span className="eu-chip eu-chip--warn"><i className="eu-dot eu-dot--warn" />{check.risk}</span>
              </div>
              <div className="eu-tiles" aria-hidden="true">
                {check.tiles.map((t) => (
                  <figure key={t.label}>
                    <div className="eu-tile">
                      <img src={t.image} alt="" loading="lazy" />
                      <svg viewBox="0 0 190 140" className={`eu-poly${t.changed ? ' eu-poly--warn' : ''}`}><polygon points="48,2 142,2 188,70 142,138 48,138 2,70" /></svg>
                    </div>
                    <figcaption>{t.label}</figcaption>
                  </figure>
                ))}
              </div>
              <p className="eu-cover__label">Land cover on registered plot</p>
              <div className="eu-cover" aria-hidden="true">
                {check.cover.filter((c) => c.pct).map((c) => <span key={c.label} style={{ flexGrow: c.pct, background: c.color }} />)}
              </div>
              <ul className="eu-cover__legend">
                {check.cover.map((c) => <li key={c.label} className="eu-chip eu-chip--cream"><i className="eu-dot" style={{ background: c.color }} />{c.label} {c.pct}%</li>)}
              </ul>
              <ul className="eu-ticks eu-ticks--sm">
                {check.checks.map((t) => <li key={t}><span><Icon name="Check" size={11} /></span>{t}</li>)}
              </ul>
              <p className="eu-note">{PL.note}</p>
            </div>
          </div>
          <div className="eu-api" data-reveal="">
            <p className="eu-api__head"><span className="eu-api__ico"><Icon name="Route" size={22} /></span>{api.title}</p>
            <ul>{api.caps.map((c) => <li key={c}><Icon name="Check" size={14} />{c}</li>)}</ul>
            <p className="eu-api__models">{api.models}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Why traceability software + GIS + automated reporting ---------- */
export function WhyTraceability() {
  const ref = useSectionReveal();
  const G = WY.gis;
  const R = WY.reporting;
  let n = 0;
  return (
    <section className="in-sec eu-why" ref={ref} aria-labelledby="eu-why-title">
      <div className="in-wrap">
        <div className="eu-why__head">
          <div className="eu-why__title">
            <p className="in-eyebrow" data-reveal="">{WY.eyebrow}</p>
            <AccentTitle id="eu-why-title" parts={WY.title} className="in-h2 eu-h2-52" />
            <p className="eu-why__text" data-reveal="">{WY.text}</p>
          </div>
          <ul className="eu-facts" data-reveal-group="">
            {WY.facts.map((f) => (
              <li key={f.label}>
                <span className="eu-facts__ico"><Icon name={f.icon} size={20} /></span>
                <span><span>{f.label}</span><strong>{f.value}</strong></span>
              </li>
            ))}
          </ul>
        </div>

        <div className="eu-steps" data-reveal-group="">
          {WY.phases.map((ph) => (
            <div key={ph.label} className="eu-steps__phase">
              <span className={`eu-chip ${ph.dark ? 'eu-chip--dark' : 'eu-chip--pale'} eu-chip--caps`}>{ph.label}</span>
              {ph.steps.map((s) => {
                n += 1;
                return (
                  <div key={s.title} className={`eu-scard${s.on ? ' is-on' : ''}`}>
                    <div className="eu-scard__top">
                      <span className="eu-scard__n">{n}</span>
                      <h3>{s.title}</h3>
                      <Icon name={s.icon} size={20} />
                    </div>
                    <p>{s.text}</p>
                  </div>
                );
              })}
            </div>
          ))}
          <div className="eu-outputs">
            <span className="eu-ico52"><Icon name={WY.outputs.icon} size={24} /></span>
            <h3>{WY.outputs.title}</h3>
            <ul>{WY.outputs.items.map((t) => <li key={t}><Icon name="Check" size={16} />{t}</li>)}</ul>
          </div>
        </div>

        <div className="eu-gis" data-reveal="">
          <div className="eu-gis__head">
            <h3>{G.title}</h3>
            <p>{G.text}</p>
          </div>
          <div className="eu-gis__grid">
            {G.routes.map((r) => (
              <div key={r.chip} className={`eu-route${r.dark ? ' eu-route--dark' : ''}`}>
                <span className={`eu-chip eu-chip--caps ${r.dark ? 'eu-chip--lime' : 'eu-chip--pale'}`}>{r.chip}</span>
                <h4>{r.title}</h4>
                <p>{r.text}</p>
                <ul>
                  {r.pros.map(([m, t]) => <li key={t}><span className={m === '–' ? 'is-con' : ''}>{m}</span>{t}</li>)}
                </ul>
                <p className="eu-route__best">{r.best}</p>
              </div>
            ))}
            <div className="eu-ints">
              <p className="eu-ints__label">{G.integrationsLabel}</p>
              {G.integrations.map((it) => (
                <div key={it.title} className="eu-int">
                  <span className="in-ico eu-ico40"><Icon name={it.icon} size={18} /></span>
                  <span><strong>{it.title}</strong><span>{it.text}</span></span>
                </div>
              ))}
            </div>
          </div>
          <p className="eu-gis__path"><Icon name="Route" size={20} />{G.path}</p>
        </div>

        <div className="eu-report">
          <div className="eu-report__photo" data-reveal-image=""><img src={R.image} alt={R.imageAlt} loading="lazy" /></div>
          <div className="eu-report__copy">
            <AccentTitle as="h3" parts={R.title} className="in-h2 eu-h2-52" />
            <p data-reveal="">{R.text}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Coverage stat ---------- */
export function Coverage() {
  const ref = useSectionReveal();
  return (
    <section className="in-sec in-sec--cream eu-cov" ref={ref} aria-labelledby="eu-cov-title">
      <div className="in-wrap eu-cov__row">
        <AccentTitle id="eu-cov-title" parts={CV.title} className="in-h2 eu-h2-56" />
        <div className="eu-cov__stat" data-reveal="">
          <strong>{CV.stat}</strong>
          <p>{CV.text}</p>
        </div>
      </div>
    </section>
  );
}

/* ---------- Due diligence certificates (lime) ---------- */
function CertCard({ data, dark }) {
  return (
    <div className={`eu-cert${dark ? ' eu-cert--dark' : ''}`}>
      <div className="eu-cert__top">
        <span className="eu-ico52"><Icon name={data.icon} size={24} /></span>
        <h3>{data.title}</h3>
      </div>
      <p className="eu-cert__lead">{data.lead}</p>
      <ul>{data.items.map((t) => <li key={t}><span><Icon name="Check" size={14} /></span>{t}</li>)}</ul>
      {data.outro && <p className="eu-cert__outro"><Icon name="ArrowRight" size={18} />{data.outro}</p>}
    </div>
  );
}

export function Certificates() {
  const ref = useSectionReveal();
  return (
    <section className="in-sec eu-certs" ref={ref} aria-labelledby="eu-ce-title">
      <div className="in-wrap">
        <h2 className="eu-certs__title" id="eu-ce-title" data-reveal="">
          <span className="eu-certs__ico"><Icon name="BadgeCheck" size={30} /></span>{CE.title}
        </h2>
        <div className="eu-certs__grid" data-reveal-group="">
          <CertCard data={CE.exporters} />
          <CertCard data={CE.importers} dark />
        </div>
      </div>
    </section>
  );
}
