import React from 'react';

/**
 * Deterministic OHLC chart for teaching. Prices and annotations share one
 * coordinate transform so labels stay attached to the market structure.
 *
 * candles: [{t, o, h, l, c}]
 * levels: [{price, label, tone: 'gold'|'green'|'red'}]
 * zones: [{from, to, low, high, label, tone}]
 * markers: [{index, label, tone, position: 'above'|'below'}]
 */
export default function PriceChart({
  title,
  subtitle,
  candles = [],
  levels = [],
  zones = [],
  markers = [],
  height = 300,
  showVolume = false,
}) {
  if (!candles.length) return null;
  const width = 760;
  const left = 58;
  const right = 18;
  const top = 38;
  const bottom = showVolume ? 252 : height - 42;
  const plotWidth = width - left - right;
  const values = candles.flatMap((c) => [c.h, c.l]).concat(
    levels.map((x) => x.price),
    zones.flatMap((z) => [z.low, z.high]),
  );
  const min = Math.min(...values);
  const max = Math.max(...values);
  const pad = Math.max((max - min) * 0.1, 0.00001);
  const lo = min - pad;
  const hi = max + pad;
  const y = (v) => top + ((hi - v) / (hi - lo)) * (bottom - top);
  const step = plotWidth / candles.length;
  const candleWidth = Math.max(4, Math.min(15, step * 0.58));
  const x = (i) => left + step * (i + 0.5);
  const tone = (value) => value === 'green' ? 'var(--tm-green)' : value === 'red' ? 'var(--tm-red)' : 'var(--tm-gold)';
  const ticks = Array.from({length: 5}, (_, i) => hi - ((hi - lo) * i) / 4);
  const volumeMax = Math.max(1, ...candles.map((c) => c.v || 0));

  return (
    <figure className="tm-market-chart">
      {(title || subtitle) && <figcaption className="tm-market-chart-heading">
        {title && <strong>{title}</strong>}
        {subtitle && <span>{subtitle}</span>}
      </figcaption>}
      <div className="tm-market-chart-scroll">
        <svg className="tm-price-chart" viewBox={`0 0 ${width} ${height}`} role="img"
          aria-label={title || 'Annotated candlestick price chart'} xmlns="http://www.w3.org/2000/svg">
          {ticks.map((v, i) => <g key={i}>
            <line x1={left} x2={width-right} y1={y(v)} y2={y(v)} className="tm-chart-gridline"/>
            <text x={left-9} y={y(v)+4} textAnchor="end" className="tm-chart-axis">{Number(v).toFixed(4).replace(/0+$/, '').replace(/\.$/, '')}</text>
          </g>)}
          {zones.map((z, i) => {
            const x1 = x(Math.max(0, z.from));
            const x2 = x(Math.min(candles.length - 1, z.to));
            return <g key={i}>
              <rect x={x1-step/2} y={y(z.high)} width={Math.max(step, x2-x1+step)} height={Math.max(1,y(z.low)-y(z.high))}
                fill={tone(z.tone)} opacity="0.13" stroke={tone(z.tone)} strokeDasharray="4 3"/>
              {z.label && <text x={x1} y={y(z.high)-5} className="tm-chart-label" fill={tone(z.tone)}>{z.label}</text>}
            </g>;
          })}
          {levels.map((level, i) => <g key={i}>
            <line x1={left} x2={width-right} y1={y(level.price)} y2={y(level.price)}
              stroke={tone(level.tone)} strokeWidth="1.5" strokeDasharray="6 4"/>
            <text x={width-right-3} y={y(level.price)-5} textAnchor="end" className="tm-chart-label" fill={tone(level.tone)}>{level.label}</text>
          </g>)}
          {candles.map((c, i) => {
            const up = c.c >= c.o;
            const color = up ? 'var(--tm-green)' : 'var(--tm-red)';
            const bodyTop = y(Math.max(c.o,c.c));
            const bodyHeight = Math.max(2, Math.abs(y(c.o)-y(c.c)));
            return <g key={i}>
              <line x1={x(i)} x2={x(i)} y1={y(c.h)} y2={y(c.l)} stroke={color} strokeWidth="1.5"/>
              <rect x={x(i)-candleWidth/2} y={bodyTop} width={candleWidth} height={bodyHeight} rx="1" fill={color}/>
              {showVolume && <rect x={x(i)-candleWidth/2} y={bottom+8} width={candleWidth}
                height={(c.v || 0) / volumeMax * 34} fill={color} opacity="0.45"/>}
            </g>;
          })}
          {markers.map((m, i) => {
            const px = x(m.index);
            const py = m.position === 'below' ? y(candles[m.index].l) + 17 : y(candles[m.index].h) - 12;
            return <g key={i}>
              <circle cx={px} cy={py} r="3.5" fill={tone(m.tone)}/>
              <text x={px} y={py + (m.position === 'below' ? 13 : -8)} textAnchor="middle" className="tm-chart-label" fill={tone(m.tone)}>{m.label}</text>
            </g>;
          })}
          {candles.map((c, i) => i % Math.max(1, Math.ceil(candles.length/8)) === 0 && (
            <text key={i} x={x(i)} y={height-13} textAnchor="middle" className="tm-chart-axis">{c.t || i+1}</text>
          ))}
        </svg>
      </div>
      <div className="tm-market-chart-legend">
        <span><i className="tm-legend-up"/> Haussière</span>
        <span><i className="tm-legend-down"/> Baissière</span>
        <span>Prix et annotations pédagogiques — données illustratives</span>
      </div>
    </figure>
  );
}
