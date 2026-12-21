/* Page-specific sections for /farm-management. */
import useSectionReveal from '../../../hooks/useSectionReveal.js';
import { AccentTitle, SectionHead, InnerVideo } from '../InnerShared.jsx';
import { Icon } from '../icons.jsx';
import { potential as PO, records as RE, countries as CO, modules as MO, stakeholders as ST } from '../../../data/inner/farmManagement.js';

const pad = (i) => String(i + 1).padStart(2, '0');

export function Potential() {
  const ref = useSectionReveal();
  return (
    <section className="in-sec in-sec--cream" ref={ref} aria-labelledby="fm-potential-title">
      <div className="in-wrap">
        <SectionHead title={PO.title} id="fm-potential-title" />
        <div className="fm-potential">
          <ul className="fm-potential__grid" data-reveal-group="">
            {PO.items.map((it) => (
              <li key={it.title} className="in-feat">
                <div className="in-feat__top">
                  <span className={`in-ico${it.lime ? ' in-ico--lime' : ''}`}><Icon name={it.icon} size={26} /></span>
                </div>
                <h3 className="in-feat__title">{it.title}</h3>
                <p className="in-feat__text">{it.text}</p>
              </li>
            ))}
          </ul>
          <InnerVideo {...PO.video} className="fm-potential__video" />
        </div>
      </div>
    </section>
  );
}

export function RecordKeeping() {
  const ref = useSectionReveal();
  return (
    <section className="in-sec in-sec--night fm-records" ref={ref} aria-labelledby="fm-records-title">
      <div className="in-wrap in-split in-split--rev">
        <div className="in-split__photo fm-records__photo" data-reveal-image=""><img src={RE.image} alt={RE.imageAlt} loading="lazy" /></div>
        <div className="in-split__copy">
          <AccentTitle parts={RE.title} id="fm-records-title" className="in-h2" />
          <p className="in-split__text" data-reveal="">{RE.text}</p>
        </div>
      </div>
    </section>
  );
}

export function Countries() {
  const ref = useSectionReveal();
  return (
    <section className="in-sec" ref={ref} aria-labelledby="fm-countries-title">
      <div className="in-wrap">
        <SectionHead
          title={CO.title} id="fm-countries-title" className="fm-countries__head"
          aside={(
            <div className="fm-countries__stat" data-reveal="">
              <strong aria-hidden="true">{CO.stat.value}</strong>
              <span className="fm-countries__label">{CO.stat.label}</span>
              <span className="fm-countries__caption">{CO.stat.caption.map((l) => <span key={l}>{l}</span>)}</span>
            </div>
          )}
        />
        <ul className="in-tiles" data-reveal-group="">
          {CO.items.map((t, i) => (
            <li key={t} className={`in-tile${i === 0 ? ' in-tile--dark' : ''}`}>
              <span className="in-num">{pad(i)}</span>
              <span className="in-tile__label">{t}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function ChipPanel({ data, dark }) {
  return (
    <div className={`in-panel${dark ? ' in-panel--dark' : ''}`}>
      <AccentTitle parts={data.title} className="in-panel__title" />
      <p className="in-panel__text">{data.text}</p>
      <ul className="in-chips">
        {data.items.map((it) => (
          <li key={it.label}><span className={`in-ico${dark ? ' in-ico--lime' : ''}`}><Icon name={it.icon} size={18} /></span>{it.label}</li>
        ))}
      </ul>
    </div>
  );
}

export function ModulesStakeholders() {
  const ref = useSectionReveal();
  return (
    <section className="in-sec in-sec--cream" ref={ref} aria-label="Modules and stakeholders">
      <div className="in-wrap in-duo" data-reveal-group="">
        <ChipPanel data={MO} />
        <ChipPanel data={ST} dark />
      </div>
    </section>
  );
}
