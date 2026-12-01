// KSeF Cost Radar weekly report, drawn in code like a technical product drawing.
// Data and texts come from content.md (test data, translated, simplified).
//
// Two drawings of the same card:
//  - desktop (from 768px): card + 3 callouts with thin leader lines on the right
//  - phone: card with numbered markers, the callouts are a numbered list below
// Both are real SVG text, so text stays sharp and at least 13 px.
//
// The bars grow once when the card enters the screen (CSS in global.css).
// Without JavaScript or with "reduce motion" they are shown at full height.
import { useEffect, useRef, useState } from 'react';

const WEEKS: [string, number][] = [
  ['31.08', 20.7],
  ['07.09', 15.0],
  ['14.09', 16.2],
  ['21.09', 15.2],
  ['28.09', 20.6],
  ['05.10', 15.1],
  ['12.10', 20.6],
];
const TYPICAL = 15.7;

const METRICS: [string, string][] = [
  ['This week', '20 558 zł'],
  ['Typical week', '15 697 zł'],
  ['Difference', '+31%'],
];

const CALLOUTS = [
  { n: 1, lines: ['typical week =', 'median of the last 4 weeks'] },
  { n: 2, lines: ['alerts explain why:', 'item, supplier, amount'] },
  { n: 3, lines: ['arrives Monday 08:00 ·', 'email + Telegram'] },
];

// Sizes of the two versions (SVG units = px at 1:1)
type Size = {
  W: number; // card width
  pad: number; // inner padding
  small: number; // small text
  tiny: number; // dates and bar values (tight space)
  body: number; // body text
  value: number; // big numbers
  footer: string[]; // footer, split into lines that fit
};
const DESKTOP: Size = {
  W: 420,
  pad: 20,
  small: 13,
  tiny: 13,
  body: 14,
  value: 20,
  footer: ['TEST DATA · TRANSLATED FROM POLISH · SIMPLIFIED'],
};
const MOBILE: Size = {
  W: 343,
  pad: 14,
  small: 14,
  tiny: 13,
  body: 14,
  value: 16,
  footer: ['TEST DATA · TRANSLATED', 'FROM POLISH · SIMPLIFIED'],
};

// Vertical positions (same for both versions)
const Y = {
  label: 32,
  week: 62,
  rule1: 80,
  metricLabel: 104,
  metricValue: 132,
  rule2: 150,
  chartLabel: 174,
  chartTop: 192,
  chartBottom: 312,
  dates: 332,
  rule3: 348,
  alertTop: 364,
  alertTitle: 382,
  item1: 408,
  item2: 430,
  alertBottom: 440,
  rule4: 456,
  footer: 478,
};
const AXIS_MAX = 24; // k zł at the top of the chart
const SCALE = (Y.chartBottom - Y.chartTop) / AXIS_MAX; // px per 1k zł
const Y_TYPICAL = Y.chartBottom - TYPICAL * SCALE;

const cardHeight = (s: Size) => Y.footer + (s.footer.length - 1) * 20 + 18;

/** Small numbered square, like a balloon on a technical drawing */
function Balloon({ n, x, y }: { n: number; x: number; y: number }) {
  return (
    <g>
      <rect className="box" x={x} y={y} width={20} height={20} />
      <text className="t-mono" x={x + 10} y={y + 14.5} fontSize={13} textAnchor="middle">
        {n}
      </text>
    </g>
  );
}

/** The report card itself */
function Card({ s, markers }: { s: Size; markers: boolean }) {
  const inner = s.W - 2 * s.pad;
  const col = inner / 3;
  const slot = inner / WEEKS.length;
  const barW = Math.round(slot * 0.56);
  const barX = (i: number) => s.pad + i * slot + (slot - barW) / 2;
  const H = cardHeight(s);
  const legendTextW = s.small * 5.9; // width of "typical 15.7"
  const legendEnd = s.W - s.pad;
  const dashTo = legendEnd - legendTextW - 6;

  return (
    <g>
      <rect className="box" x={0.5} y={0.5} width={s.W - 1} height={H - 1} />

      {/* Header */}
      <text className="t-mono-muted" x={s.pad} y={Y.label} fontSize={s.small} letterSpacing="0.06em">
        KSEF COST RADAR · WEEKLY REPORT
      </text>
      <text className="t strong" x={s.pad} y={Y.week} fontSize={20}>
        Week 12–18 Oct
      </text>
      <line className="rule" x1={s.pad} x2={s.W - s.pad} y1={Y.rule1} y2={Y.rule1} />

      {/* Three numbers */}
      {METRICS.map(([label, value], i) => (
        <g key={label}>
          <text className="t-muted" x={s.pad + i * col} y={Y.metricLabel} fontSize={s.small}>
            {label}
          </text>
          <text className="t-mono" x={s.pad + i * col} y={Y.metricValue} fontSize={s.value} fontWeight={500}>
            {value}
          </text>
        </g>
      ))}
      <line className="rule" x1={s.pad} x2={s.W - s.pad} y1={Y.rule2} y2={Y.rule2} />

      {/* Chart label and legend */}
      <text className="t-muted" x={s.pad} y={Y.chartLabel} fontSize={s.small}>
        Last 7 weeks (k zł)
      </text>
      <line className="wire-dash" x1={dashTo - 22} x2={dashTo} y1={Y.chartLabel - 4} y2={Y.chartLabel - 4} />
      <text className="t-muted" x={legendEnd} y={Y.chartLabel} fontSize={s.small} textAnchor="end">
        typical 15.7
      </text>

      {/* Bars: outlined, the current week in amber */}
      {WEEKS.map(([date, value], i) => {
        const h = value * SCALE;
        const isCurrent = i === WEEKS.length - 1;
        return (
          <rect
            key={date}
            className={`bar ${isCurrent ? 'box-amber' : 'box'}`}
            style={{ transitionDelay: `${i * 70}ms` }}
            x={barX(i)}
            y={Y.chartBottom - h}
            width={barW}
            height={h}
            vectorEffect="non-scaling-stroke"
          />
        );
      })}
      <line className="wire" x1={s.pad} x2={s.W - s.pad} y1={Y.chartBottom} y2={Y.chartBottom} />
      {/* Typical week line, drawn over the bars */}
      <line className="wire-dash" x1={s.pad} x2={s.W - s.pad} y1={Y_TYPICAL} y2={Y_TYPICAL} />
      {/* Labels last, with a paper-coloured halo so the dashed line never cuts through them */}
      {WEEKS.map(([date, value], i) => (
        <g key={date}>
          <text
            className="bar-value t-mono-muted halo"
            x={barX(i) + barW / 2}
            y={Y.chartBottom - value * SCALE - 6}
            fontSize={s.tiny}
            textAnchor="middle"
          >
            {value.toFixed(1)}
          </text>
          <text className="t-mono-muted" x={barX(i) + barW / 2} y={Y.dates} fontSize={s.tiny} textAnchor="middle">
            {date}
          </text>
        </g>
      ))}
      <line className="rule" x1={s.pad} x2={s.W - s.pad} y1={Y.rule3} y2={Y.rule3} />

      {/* Alert */}
      <rect className="ink" x={s.pad} y={Y.alertTop} width={3} height={Y.alertBottom - Y.alertTop} />
      <text className="t strong" x={s.pad + 14} y={Y.alertTitle} fontSize={s.body}>
        Food: 13 137 zł, 23% more than usual
      </text>
      {[
        ['Butter extra 82%', '+743 zł', Y.item1],
        ['Tiger prawns', '+714 zł', Y.item2],
      ].map(([name, amount, y]) => (
        <g key={name}>
          <text className="t" x={s.pad + 14} y={y} fontSize={s.body}>
            {name}
          </text>
          <text className="t-mono" x={s.W - s.pad - 84} y={y} fontSize={s.body} textAnchor="end">
            {amount}
          </text>
          <text className="t-muted" x={s.W - s.pad} y={y} fontSize={s.body} textAnchor="end">
            (new item)
          </text>
        </g>
      ))}
      <line className="rule" x1={s.pad} x2={s.W - s.pad} y1={Y.rule4} y2={Y.rule4} />

      {/* Footer note */}
      {s.footer.map((line, i) => (
        <text
          key={line}
          className="t-mono-muted"
          x={s.pad}
          y={Y.footer + i * 20}
          fontSize={s.small}
          letterSpacing="0.04em"
        >
          {line}
        </text>
      ))}

      {/* Phone version: numbered markers on the card itself */}
      {markers && (
        <>
          <Balloon n={3} x={s.W - s.pad - 20} y={Y.label - 15} />
          <Balloon n={1} x={dashTo - 22 - 28} y={Y.chartLabel - 15} />
          <Balloon n={2} x={s.W - s.pad - 20} y={Y.alertTitle - 15} />
        </>
      )}
    </g>
  );
}

const TITLE = 'KSeF Cost Radar weekly report';
const DESC =
  'Test data, translated from Polish, simplified. Week 12–18 Oct. This week 20 558 zł, typical week 15 697 zł, difference +31%. ' +
  'Last 7 weeks in thousands of złoty: 31.08 20.7, 07.09 15.0, 14.09 16.2, 21.09 15.2, 28.09 20.6, 05.10 15.1, 12.10 20.6; typical 15.7. ' +
  'Alert: Food 13 137 zł, 23% more than usual. Butter extra 82% +743 zł (new item), Tiger prawns +714 zł (new item). ' +
  'Notes: 1, typical week = median of the last 4 weeks. 2, alerts explain why: item, supplier, amount. 3, arrives Monday 08:00 · email + Telegram.';

interface Props {
  /** Optional caption: "FIG. {figure} — {caption}" */
  caption?: string;
  figure?: string | number;
}

export default function RadarReportCard({ caption, figure }: Props) {
  const ref = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(false);

  // Start the bar animation once, when at least a third of the card is visible
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!('IntersectionObserver' in window)) {
      setInView(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.33 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const dH = cardHeight(DESKTOP);
  const mH = cardHeight(MOBILE);
  // Desktop callout positions: [number, y of the target, start of the leader line]
  const desktopTargets: { n: number; y: number }[] = [
    { n: 3, y: 42 },
    { n: 1, y: Y_TYPICAL },
    { n: 2, y: (Y.alertTop + Y.alertBottom) / 2 },
  ];

  return (
    <figure ref={ref} className={`radar-card${inView ? ' is-in' : ''}`}>
      {/* ---------- Desktop: card + callouts ---------- */}
      <svg
        className="gfx hidden md:block"
        width={680}
        height={dH}
        viewBox={`0 0 680 ${dH}`}
        style={{ maxWidth: 680 }}
        role="img"
        aria-labelledby="radar-card-title-d radar-card-desc-d"
      >
        <title id="radar-card-title-d">{TITLE}</title>
        <desc id="radar-card-desc-d">{DESC}</desc>
        <Card s={DESKTOP} markers={false} />

        {/* 3: bracket next to the header */}
        <path className="lead" d="M424 14 H430 V70 H424" />
        {/* 1: dot on the dashed typical line */}
        <circle className="ink" cx={DESKTOP.W - DESKTOP.pad} cy={Y_TYPICAL} r={2.5} />
        <line className="lead" x1={DESKTOP.W - DESKTOP.pad} x2={430} y1={Y_TYPICAL} y2={Y_TYPICAL} />
        {/* 2: bracket next to the alert */}
        <path className="lead" d={`M424 ${Y.alertTop} H430 V${Y.alertBottom} H424`} />

        {desktopTargets.map(({ n, y }) => {
          const callout = CALLOUTS.find((c) => c.n === n)!;
          return (
            <g key={n}>
              <line className="lead" x1={430} x2={456} y1={y} y2={y} />
              <Balloon n={n} x={456} y={y - 10} />
              {callout.lines.map((line, i) => (
                <text key={line} className="t" x={486} y={y + 5 + i * 20} fontSize={14}>
                  {line}
                </text>
              ))}
            </g>
          );
        })}
      </svg>

      {/* ---------- Phone: card with markers, list below ---------- */}
      <svg
        className="gfx md:hidden"
        viewBox={`0 0 ${MOBILE.W} ${mH}`}
        style={{ maxWidth: 420 }}
        role="img"
        aria-labelledby="radar-card-title-m radar-card-desc-m"
      >
        <title id="radar-card-title-m">{TITLE}</title>
        <desc id="radar-card-desc-m">{DESC}</desc>
        <Card s={MOBILE} markers={true} />
      </svg>
      <ol className="mt-2 space-y-1 md:hidden" aria-hidden="true">
        {CALLOUTS.map((c) => (
          <li key={c.n} className="flex items-start gap-1.5 text-small">
            <span className="flex h-2.5 w-2.5 shrink-0 items-center justify-center border border-ink font-mono text-[13px]">
              {c.n}
            </span>
            <span className="pt-px">{c.lines.join(' ')}</span>
          </li>
        ))}
      </ol>

      {caption && (
        <figcaption className="label mt-2 border-t border-line pt-1 text-muted">
          FIG. {figure} — {caption}
        </figcaption>
      )}
    </figure>
  );
}
