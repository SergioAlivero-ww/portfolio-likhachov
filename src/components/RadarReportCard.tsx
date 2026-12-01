// KSeF Cost Radar weekly report, drawn in code like a technical product drawing.
// Data and texts come from content.md (test data, translated, simplified).
//
// Small amber circles with numbers sit on the card itself (header, typical-week
// line, alert). The legend with the same numbers is a list below the card.
//
// Two sizes of the same card:
//  - from 768px: drawn 420 px wide, shown at most 560 px wide
//  - phone: drawn 343 px wide, tighter padding, footer on two lines, at most 420 px wide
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

// Legend below the card. The number of each line = its place in the list (1, 2, 3).
const LEGEND = [
  'typical week = median of the last 4 weeks',
  'alerts explain why: item, supplier, amount',
  'arrives Monday 08:00 · email + Telegram',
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

const MARKER_R = 9; // radius of the numbered circles
const MARKER_ROOM = 8; // free space right of the bars, so marker 1 never touches the last bar

const cardHeight = (s: Size) => Y.footer + (s.footer.length - 1) * 20 + 18;

/** Small amber circle with a number, like a balloon on a technical drawing */
function Marker({ n, x, y }: { n: number; x: number; y: number }) {
  return (
    <g>
      <circle className="box-amber" cx={x} cy={y} r={MARKER_R} />
      <text className="t-mono" x={x} y={y + 4.5} fontSize={13} textAnchor="middle">
        {n}
      </text>
    </g>
  );
}

/** The report card itself */
function Card({ s }: { s: Size }) {
  const inner = s.W - 2 * s.pad;
  const right = s.W - s.pad; // right edge of the content: the markers sit on it
  const col = inner / 3;
  const slot = (inner - MARKER_ROOM) / WEEKS.length;
  const barW = Math.round(slot * 0.56);
  const barX = (i: number) => s.pad + i * slot + (slot - barW) / 2;
  const H = cardHeight(s);
  const legendTextW = s.small * 5.9; // width of "typical 15.7"
  const dashTo = right - legendTextW - 6;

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
      <line className="rule" x1={s.pad} x2={right} y1={Y.rule1} y2={Y.rule1} />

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
      <line className="rule" x1={s.pad} x2={right} y1={Y.rule2} y2={Y.rule2} />

      {/* Chart label and legend */}
      <text className="t-muted" x={s.pad} y={Y.chartLabel} fontSize={s.small}>
        Last 7 weeks (k zł)
      </text>
      <line className="wire-dash" x1={dashTo - 22} x2={dashTo} y1={Y.chartLabel - 4} y2={Y.chartLabel - 4} />
      <text className="t-muted" x={right} y={Y.chartLabel} fontSize={s.small} textAnchor="end">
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
      <line className="wire" x1={s.pad} x2={right} y1={Y.chartBottom} y2={Y.chartBottom} />
      {/* Typical week line, drawn over the bars */}
      <line className="wire-dash" x1={s.pad} x2={right} y1={Y_TYPICAL} y2={Y_TYPICAL} />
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
      <line className="rule" x1={s.pad} x2={right} y1={Y.rule3} y2={Y.rule3} />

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
          <text className="t-mono" x={right - 84} y={y} fontSize={s.body} textAnchor="end">
            {amount}
          </text>
          <text className="t-muted" x={right} y={y} fontSize={s.body} textAnchor="end">
            (new item)
          </text>
        </g>
      ))}
      <line className="rule" x1={s.pad} x2={right} y1={Y.rule4} y2={Y.rule4} />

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

      {/* Numbered markers, explained in the legend below the card */}
      <Marker n={1} x={right} y={Y_TYPICAL} />
      <Marker n={2} x={right} y={Y.alertTitle - 5} />
      <Marker n={3} x={right} y={Y.label - 5} />
    </g>
  );
}

// Text for screen readers (aria-label instead of <title>, so no tooltip on hover)
const LABEL =
  'KSeF Cost Radar weekly report. Test data, translated from Polish, simplified. Week 12–18 Oct. ' +
  'This week 20 558 zł, typical week 15 697 zł, difference +31%. ' +
  'Last 7 weeks in thousands of złoty: 31.08 20.7, 07.09 15.0, 14.09 16.2, 21.09 15.2, 28.09 20.6, 05.10 15.1, 12.10 20.6; typical 15.7. ' +
  'Alert: Food 13 137 zł, 23% more than usual. Butter extra 82% +743 zł (new item), Tiger prawns +714 zł (new item). ' +
  'Markers 1 to 3 are explained in the list below.';

interface Props {
  /** Optional caption: "FIG. {figure} — {caption}" … "NTS" */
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

  return (
    // Max width: 420 px on phones, 560 px from 768px (the card scales up a little).
    // The classes stand alone with spaces around them, otherwise Tailwind does not find them.
    <figure ref={ref} className={`radar-card max-w-[420px] md:max-w-[560px] ${inView ? 'is-in' : ''}`}>
      {/* The card with crop marks at its corners (class in global.css) */}
      <div className="crop-marks">
        {/* From 768px: the bigger card */}
        <svg
          className="gfx hidden md:block"
          width={DESKTOP.W}
          height={dH}
          viewBox={`0 0 ${DESKTOP.W} ${dH}`}
          role="img"
          aria-label={LABEL}
        >
          <Card s={DESKTOP} />
        </svg>

        {/* Phone: the smaller card, it scales with the screen */}
        <svg className="gfx md:hidden" viewBox={`0 0 ${MOBILE.W} ${mH}`} role="img" aria-label={LABEL}>
          <Card s={MOBILE} />
        </svg>
      </div>

      {/* Legend: the same numbers as the markers on the card */}
      <ol className="mt-2 space-y-1">
        {LEGEND.map((text, i) => (
          <li key={text} className="flex items-start gap-1.5 text-small">
            <span className="mt-0.25 flex h-2.25 w-2.25 shrink-0 items-center justify-center rounded-full border border-ink bg-amber font-mono text-[13px] leading-none">
              {i + 1}
            </span>
            <span>{text}</span>
          </li>
        ))}
      </ol>

      {caption && (
        <figcaption className="label mt-2 flex justify-between gap-2 border-t border-line pt-1 text-muted">
          <span>
            FIG. {figure} — {caption}
          </span>
          <span>NTS</span>
        </figcaption>
      )}
    </figure>
  );
}
