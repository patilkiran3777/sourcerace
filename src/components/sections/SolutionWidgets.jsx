import { useLayoutEffect, useRef } from 'react';
import PropTypes from 'prop-types';
import { asset } from '../../data/asset.js';
import '@fontsource/inter/latin-300.css';
import '@fontsource/inter/latin-400.css';
import '@fontsource/inter/latin-400-italic.css';
import '@fontsource/inter/latin-600.css';
import '@fontsource/inter/latin-700.css';
import '@fontsource/plus-jakarta-sans/latin-700.css';
import '@fontsource/plus-jakarta-sans/latin-800.css';
import '../../styles/sections/solution-widgets.css';

/*
 * Product-UI widgets shown in the "SourceTrace's Software Solutions" cards
 * (Figma: mockup → sourcetrace-mockup-v7 → Group 1171275893).
 * Each widget is a static illustration laid out at its Figma size and scaled
 * as a whole to the card width, so text and charts stay sharp at any DPI.
 */

const src = (name) => asset(`/images/solutions/widgets/${name}`);

/* Primitives: absolutely positioned text / box / image in design px. */
function T({ x, y, s, w = 400, c = '#edf0ee', jakarta, italic, align, children, style }) {
  return (
    <span
      className={`sw-t${jakarta ? ' sw-t--jakarta' : ''}${align ? ` sw-t--${align}` : ''}`}
      style={{ left: x, top: y, fontSize: s, fontWeight: w, color: c, fontStyle: italic ? 'italic' : undefined, ...style }}
    >
      {children}
    </span>
  );
}
function B({ x, y, w, h, r, bg, className = '', style, children }) {
  return (
    <div className={`sw-b ${className}`} style={{ left: x, top: y, width: w, height: h, borderRadius: r, background: bg, ...style }}>
      {children}
    </div>
  );
}
function I({ name, x, y, w, h = w, style }) {
  return <img className="sw-i" src={src(name)} alt="" style={{ left: x, top: y, width: w, height: h, ...style }} />;
}

/* Scales a fixed-size design frame to the width of its container. */
function Stage({ w, h, children }) {
  const ref = useRef(null);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const fit = () => el.style.setProperty('--sw-k', String(el.clientWidth / w));
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    return () => ro.disconnect();
  }, [w]);
  return (
    <div className="sw-stage" ref={ref} style={{ aspectRatio: `${w} / ${h}` }}>
      <div className="sw-frame" style={{ width: w, height: h }}>{children}</div>
    </div>
  );
}

/* ── Real-Time Monitoring: CO₂e contribution by species ─────────────── */
const SPECIES = [
  { name: 'Acacia nilotica', val: '183.7 t', color: '#3d1d84', col: 0, row: 0 },
  { name: 'Moringa oleifera', val: '113.5 t', color: '#6b3fc4', col: 0, row: 1 },
  { name: 'Ziziphus mauritiana', val: '73 t', color: '#8e62d9', col: 1, row: 0 },
  { name: 'Prosopis cineraria', val: '71.3 t', color: '#b48ee6', col: 1, row: 1 },
  { name: 'Conocarpus', val: '34.5 t', color: '#d6bdf2', col: 0, row: 2 },
  { name: 'Other species', val: '9 t', color: '#251636', col: 1, row: 2, plain: true },
];
const SPECIES_ROW_Y = [67, 87.63, 108];

function Co2Widget() {
  return (
    <Stage w={380} h={399}>
      <div className="sw-card" style={{ borderRadius: 20.58 }}>
        <T x={15.53} y={17.01} s={14.395} w={600}>CO₂e contribution by species</T>
        <T x={15.53} y={37.1} s={12.126} c="#99a69c">Tonnes CO₂e to date</T>
        {SPECIES.map((sp) => {
          const y = SPECIES_ROW_Y[sp.row];
          const x = sp.col ? 194 : 16;
          return (
            <span key={sp.name}>
              <B x={x} y={y + 2.37} w={9.26} h={9.26} r={1.98} bg={sp.color} />
              <T x={x + 15.87} y={y} s={11.24} c="#ccd3ce" italic={!sp.plain}>{sp.name}</T>
              <T x={sp.col ? 355 : 170} y={y} s={11.24} w={600} align="r">{sp.val}</T>
            </span>
          );
        })}
        <I name="co2-donut.svg" x={64} y={146} w={234} />
        <T x={180.39} y={232.41} s={35.565} w={700} jakarta align="c">485 t</T>
        <T x={181} y={275.53} s={17.21} c="#99a69c" align="c">CO₂e total</T>
      </div>
    </Stage>
  );
}

/* ── Analysis & Health Prediction: AI Programme Health Score ───────── */
const HEALTH_DIMS = [
  { label: 'Planting', val: '69', icon: 'health-icon-sprout.svg', tint: '#362a16' },
  { label: 'Survival', val: '100', icon: 'health-icon-heart.svg', tint: '#18351b' },
  { label: 'Carbon', val: '73', icon: 'health-icon-cloud.svg', tint: '#231636' },
  { label: 'Canopy', val: '94', icon: 'health-icon-tree.svg', tint: '#173530' },
  { label: 'Social', val: '100', icon: 'health-icon-users.svg', tint: '#162236' },
  { label: 'Operations', val: '75', icon: 'health-icon-cog.svg', tint: '#361916' },
];

function HealthWidget() {
  return (
    <Stage w={381} h={371}>
      <div className="sw-card" style={{ borderRadius: 20.58 }}>
        <B x={16.85} y={18.84} w={29.75} h={29.75} r={6.61} bg="#18351b">
          <I name="health-icon-activity.svg" x={7.6} y={7.6} w={14.55} />
        </B>
        <T x={57} y={17} s={14.395} w={600}>AI Programme Health Score</T>
        <T x={57} y={39} s={9.24} c="#a2aea6">Computed across 6 dimensions · all modules</T>
        <B x={285} y={13} w={86} h={29} r={9.26} bg="#18351b">
          <T x={7} y={6} s={14.988} w={700} c="#62e482">▲</T>
          <T x={27} y={3} s={10.58} w={300} c="#62e482" style={{ lineHeight: '11px' }}>
            4 PTS<br />this month
          </T>
        </B>

        <I name="health-gauge.svg" x={15} y={69} w={137} />
        <T x={83.8} y={104.79} s={40.995} w={800} jakarta align="c">85</T>
        <T x={83.76} y={150.26} s={10.247} c="#a2aea6" align="c">/ 100</T>
        <B x={55.99} y={181.73} w={55.019} h={16.178} r={8.093} bg="#18351b">
          <T x={27.71} y={2.38} s={9.17} w={700} c="#62e482" align="c">Excellent</T>
        </B>

        <I name="health-radar.svg" x={219.03} y={79.97} w={110.859} />
        <T x={275.32} y={69} s={8.988} w={500} c="#ccd3ce" align="c">Planting</T>
        <T x={328.51} y={98.71} s={8.988} w={500} c="#ccd3ce">Survival</T>
        <T x={321.34} y={159.16} s={8.988} w={500} c="#ccd3ce">Carbon</T>
        <T x={292.87} y={192.97} s={8.988} w={500} c="#ccd3ce" align="r">Canopy</T>
        <T x={218.25} y={159.16} s={8.988} w={500} c="#ccd3ce" align="r">Social</T>
        <T x={223.85} y={95.64} s={8.988} w={500} c="#ccd3ce" align="r">Operations</T>

        {HEALTH_DIMS.map((d, i) => (
          <B key={d.label} x={[16.85, 137.95, 258.54][i % 3]} y={i < 3 ? 228 : 262.23} w={114.461} h={27.081} r={6.129} bg="#0f1411">
            <B x={6.64} y={4.6} w={17.374} h={17.374} r={4.088} bg={d.tint}>
              <I name={d.icon} x={4.09} y={4.09} w={9.197} />
            </B>
            <T x={29.12} y={8.13} s={9.197} c="#ccd3ce">{d.label}</T>
            <T x={107.7} y={8.13} s={9.197} w={700} align="r">{d.val}</T>
          </B>
        ))}
      </div>
    </Stage>
  );
}

/* ── Sensor Device Integration: Deforestation risk result ──────────── */
const RISK_YEARS = [
  { year: '2021', dot: 9.79, text: 23.29 },
  { year: '2022', dot: 69.07, text: 82.56 },
  { year: '2023', dot: 128.87, text: 142.37 },
  { year: '2024', dot: 188.67, text: 202.17 },
];
const RISK_PLOTS = [
  { id: 'P-01', farmer: 'Farmer F-028 · 300 kg', y: 331.64 },
  { id: 'P-02', farmer: 'Farmer F-039 · 360 kg', y: 366.04 },
];

function RiskWidget() {
  return (
    <Stage w={380} h={424}>
      <div className="sw-card" style={{ borderRadius: 21.367 }}>
        <T x={17.96} y={15.35} s={15.107} w={600}>Deforestation risk result</T>
        <T x={17.96} y={36.96} s={11.67} c="#99a69c">per plot · batch roll-up</T>

        <I name="risk-gauge.svg" x={37.35} y={70} w={303.595} h={170.447} />
        <T x={187.42} y={135.41} s={40.473} w={800} c="#68de89" jakarta align="c">LOW</T>
        <T x={54.26} y={236.87} s={20.236} c="#99a69c" align="c">Low</T>
        <T x={320.66} y={236.87} s={20.236} c="#99a69c" align="c">High</T>

        <B x={12.46} y={282.84} w={353.005} h={44.459} r={6.348} bg="#0f1411">
          <T x={9.53} y={7.63} s={9.526} c="#ccd3ce">Continuous monitoring</T>
          <T x={343.62} y={7.63} s={9.526} w={600} c="#62e482" align="r">0 alerts since cut-off</T>
          {RISK_YEARS.map((r) => (
            <span key={r.year}>
              <I name="risk-dot.svg" x={r.dot} y={26.73} w={8.997} />
              <T x={r.text} y={25.62} s={9.526} c="#ccd3ce">{r.year}</T>
            </span>
          ))}
          <I name="risk-icon-loader.svg" x={247.69} y={26.46} w={9.526} />
          <T x={261.98} y={25.62} s={9.526} c="#99a69c">Next pass · 3 days</T>
        </B>

        {RISK_PLOTS.map((p) => (
          <B key={p.id} x={12.46} y={p.y} w={353.005} h={29.106} r={5.291} bg="#151a17" className="sw-b--line" style={{ borderWidth: 0.8 }}>
            <T x={8.2} y={7.76} s={10.054} w={700}>{p.id}</T>
            <T x={36.77} y={8.16} s={9.526} c="#99a69c">{p.farmer}</T>
            <B x={295.05} y={5.56} w={48.165} h={16.41} r={8.205} bg="#18351b">
              <T x={24.17} y={2.6} s={8.997} w={600} c="#62e482" align="c">Low risk</T>
            </B>
          </B>
        ))}
      </div>
    </Stage>
  );
}

/* ── Data Visualization: soil map (Nasarawa State) ─────────────────── */
const MAP_FACTS = [
  { label: 'Available water (0–30 cm)', val: '142 mm', y: 14.4 },
  { label: 'Topsoil pH', val: '5.8', y: 23.37 },
  { label: 'Bulk density', val: '1.34 g/cm³', y: 32.05 },
  { label: 'Dominant texture', val: 'Sandy loam', y: 41.02 },
];
const MAP_RAMP = [
  { color: '#17221c', x: 5.88, label: '100', lx: 10.06 },
  { color: '#153322', x: 25.21, label: '115', lx: 31.33 },
  { color: '#08482a', x: 44.54, label: '130', lx: 52.75 },
  { color: '#006138', x: 63.87, label: '145', lx: 74.1 },
  { color: '#007948', x: 83.2, label: '160', lx: 95.45 },
  { color: '#499d74', x: 102.53, label: '175', lx: 117.01 },
];

function MapWidget() {
  return (
    <Stage w={381} h={348.22}>
      <div className="sw-card" style={{ borderRadius: 21.423 }}>
        <img className="sw-i sw-i--cover" src={src('map-nasarawa.webp')} alt="" style={{ left: -0.48, top: -0.48, width: 380.161, height: 347.382 }} />

        <B x={6.52} y={5.96} w={87.406} h={14.288} r={3.36} bg="#151a17" className="sw-b--float">
          <I name="map-icon-pin.svg" x={5.04} y={4.34} w={5.602} />
          <T x={14.29} y={3.54} s={5.881} w={600}>Nasarawa</T>
          <B x={44.54} y={3.36} w={37.822} h={7.284} r={1.682} bg="#1d231f">
            <T x={19.31} y={0.89} s={4.483} c="#99a69c" align="c">State · 13 LGAs</T>
          </B>
        </B>

        <B x={97.85} y={5.96} w={159.125} h={14.288} r={3.36} bg="#151a17" className="sw-b--float">
          <B x={1.68} y={1.68} w={41.741} h={10.928} r={2.521} bg="#18351b">
            <T x={20.86} y={2.5} s={5.042} w={600} c="#62e482" align="c">Soil properties</T>
          </B>
          <T x={49.03} y={4.18} s={5.042} c="#ccd3ce">Crop vigour (NDVI)</T>
          <T x={101.97} y={4.18} s={5.042} c="#ccd3ce">Land use</T>
          <T x={132.23} y={4.18} s={5.042} c="#ccd3ce">Elevation</T>
        </B>

        <B x={359.23} y={6.24} w={13.729} h={28.296} r={2.801} bg="#151a17" className="sw-b--float">
          <I name="map-icon-plus.svg" x={4.06} y={4.48} w={5.602} />
          <B x={0} y={14.01} w={13.729} h={0.28} bg="#2a312c" />
          <I name="map-icon-minus.svg" x={4.06} y={18.77} w={5.602} />
        </B>

        <B x={269.3} y={40.14} w={96.092} h={51.826} r={3.924} bg="#151a17" style={{ boxShadow: '0 1.682px 5.602px rgba(0, 0, 0, 0.18)' }}>
          <I name="map-dot.svg" x={6.03} y={5.75} w={3.644} />
          <T x={14.01} y={3.96} s={5.881} w={600}>Lafia LGA</T>
          <B x={59.39} y={4.2} w={31.097} h={7.004} r={3.5} bg="#18351b">
            <T x={15.62} y={0.96} s={4.203} w={600} c="#62e482" align="c">State capital</T>
          </B>
          {MAP_FACTS.map((f) => (
            <span key={f.label}>
              <T x={5.6} y={f.y} s={5.042} c="#b0bbb3">{f.label}</T>
              <T x={90.8} y={f.y} s={5.042} w={600} align="r">{f.val}</T>
            </span>
          ))}
        </B>

        <B x={6.52} y={302.64} w={126.905} h={36.978} r={3.924} bg="#151a17" style={{ boxShadow: '0 1.119px 3.924px rgba(0, 0, 0, 0.12)' }}>
          <T x={5.88} y={4.67} s={5.322} w={600}>Available water capacity · 0–30 cm</T>
          <T x={5.88} y={11.53} s={4.483} c="#99a69c">mm, LGA average</T>
          {MAP_RAMP.map((r, i) => (
            <span key={r.label}>
              <B x={r.x} y={21.01} w={18.771} h={3.924} r={i === 0 || i === MAP_RAMP.length - 1 ? 1.403 : 0} bg={r.color} />
              <T x={r.lx} y={26.38} s={4.483} c="#99a69c" align="c">{r.label}</T>
            </span>
          ))}
        </B>
      </div>
    </Stage>
  );
}

/* ── FieldMinder: Predictive forecasts ─────────────────────────────── */
const FORECASTS = [
  {
    x: 19.64, icon: 'fc-icon-tree.svg', tint: '#18351b', label: 'Trees by 2028',
    badge: { text: 'On track', x: 204.39, w: 63.082, bg: '#18351b', c: '#62e482' },
    value: '104,250', vs: 'vs 100,000 target', vsX: 127.34, target: 'Target 100k',
    chart: 'fc-chart-trees.svg', chartY: 81.01, chartH: 62.157,
  },
  {
    x: 314.02, icon: 'fc-icon-cloud.svg', tint: '#231636', label: 'CO₂e sequestered by 2028', labelSize: 10.822,
    badge: { text: '507 t short', x: 186.77, w: 80.705, bg: '#362a16', c: '#f2b554' },
    value: '1,493 t', vs: 'vs 2,000 t target', vsX: 106.77, target: 'Target 2,000 t',
    chart: 'fc-chart-co2.svg', chartY: 78.84,
  },
  {
    x: 609.64, icon: 'fc-icon-ccheck.svg', tint: '#362a16', label: 'Carbon credits (VCUs)',
    badge: { text: '424 short', x: 198.51, w: 68.957, bg: '#362a16', c: '#f2b554' },
    value: '~976', vs: 'vs 1,400 target', vsX: 83.38, target: 'Target 1,400',
    chart: 'fc-chart-credits.svg', chartY: 79.46,
  },
];
const MILESTONES = [
  {
    x: 19.64, icon: 'fc-icon-zap.svg', tint: '#162236', value: '55,840 kWh', label: 'Solar energy by 2028',
    badge: { text: 'On track', x: 204.14, w: 63.326, bg: '#18351b', c: '#62e482' }, bar: { w: 79.162, c: '#2f6fd6' },
  },
  {
    x: 314.02, icon: 'fc-icon-usercheck.svg', tint: '#173530', value: 'Dec 2027', label: 'All farmers enrolled',
    badge: { text: '+156 / mo', x: 198.08, w: 69.387, bg: '#173530', c: '#68ded5' }, bar: { w: 43.542, c: '#1f8f86' },
  },
  {
    x: 609.64, icon: 'fc-icon-sprout.svg', tint: '#361916', value: 'Jul 2026', label: 'Nursery restock needed',
    badge: { text: '~4 months', x: 198.08, w: 69.387, bg: '#361916', c: '#d2463a' }, bar: { w: 22.169, c: '#d2463a' },
  },
];

function Badge({ b, y }) {
  return (
    <B x={b.x} y={y} w={b.w} h={17.314} r={8.662} bg={b.bg}>
      <T x={b.w / 2} y={2.57} s={9.896} w={700} c={b.c} align="c">{b.text}</T>
    </B>
  );
}
Badge.propTypes = { b: PropTypes.object.isRequired, y: PropTypes.number.isRequired };

function ForecastWidget() {
  return (
    <Stage w={912} h={311.48}>
      <div className="sw-card" style={{ borderRadius: 19.25 }}>
        <I name="fc-icon-trend.svg" x={20.26} y={23.12} w={13.61} />
        <T x={41.91} y={21.51} s={13.61} w={600}>Predictive forecasts</T>
        <T x={187.25} y={27.71} s={11.131} c="#a2aea6">Projected outcomes at current pace · horizon 2028 · shaded band = 80% confidence</T>

        {FORECASTS.map((f) => (
          <B key={f.label} x={f.x} y={55.28} w={282.009} h={163.889} r={9.896} bg="#151a17" className="sw-b--line">
            <B x={14.53} y={12.67} w={21.027} h={21.027} r={4.948} bg={f.tint}>
              <I name={f.icon} x={4.95} y={4.95} w={11.131} />
            </B>
            <T x={46.69} y={16.17} s={f.labelSize || 11.748} c="#ccd3ce">{f.label}</T>
            <Badge b={f.badge} y={12.06} />
            <T x={14.53} y={38.36} s={25.976} w={800} jakarta>{f.value}</T>
            <T x={f.vsX} y={51.42} s={11.748} c="#a2aea6">{f.vs}</T>
            <T x={19.48} y={75.09} s={9.279} c="#99a69c">{f.target}</T>
            <I name={f.chart} x={11.44} y={f.chartY} w={259.747} h={f.chartH || 61.848} />
            <T x={29.09} y={139.56} s={9.896} c="#99a69c" align="c">2025</T>
            <T x={133.89} y={139.56} s={9.896} c="#99a69c" align="c">Today</T>
            <T x={239.36} y={139.56} s={9.896} c="#99a69c" align="c">2028</T>
          </B>
        ))}

        {MILESTONES.map((m) => (
          <B key={m.label} x={m.x} y={234.63} w={282.009} h={56.282} r={9.896} bg="#151a17" className="sw-b--line">
            <B x={12.67} y={12.67} w={29.689} h={29.689} r={7.418} bg={m.tint}>
              <I name={m.icon} x={7.42} y={7.43} w={14.845} />
            </B>
            <T x={55.96} y={10.42} s={16.079} w={700} jakarta>{m.value}</T>
            <T x={55.96} y={32.71} s={11.131} c="#a2aea6">{m.label}</T>
            <Badge b={m.badge} y={15.14} />
            <B x={188.31} y={39.26} w={79.162} h={4.331} r={2.469} bg="#1d231f" />
            <B x={188.31} y={39.26} w={m.bar.w} h={4.331} r={2.469} bg={m.bar.c} />
          </B>
        ))}
      </div>
    </Stage>
  );
}

const WIDGETS = {
  co2: Co2Widget,
  health: HealthWidget,
  risk: RiskWidget,
  map: MapWidget,
  forecast: ForecastWidget,
};

export default function SolutionWidget({ name }) {
  const Widget = WIDGETS[name];
  return Widget ? <Widget /> : null;
}
SolutionWidget.propTypes = { name: PropTypes.oneOf(Object.keys(WIDGETS)).isRequired };
