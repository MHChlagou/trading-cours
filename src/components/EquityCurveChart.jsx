import React from 'react';

/** Equity curve built from sequential net R results, including peak-to-trough drawdown. */
export default function EquityCurveChart({title = 'Courbe de capital en R', trades = []}) {
  if (!trades.length) return null;
  let running = 0;
  let peak = 0;
  const points = trades.map((r, i) => {
    running += r;
    peak = Math.max(peak, running);
    return {trade:i+1, equity:running, drawdown:running-peak, r};
  });
  const values = points.map(p=>p.equity).concat([0]);
  const min = Math.min(...values);
  const max = Math.max(...values);
  const pad = Math.max((max-min)*.12,.5);
  const lo = min-pad, hi = max+pad;
  const left=48, right=18, top=24, bottom=220, width=720, height=280;
  const x=i=>left+(i/Math.max(1,points.length-1))*(width-left-right);
  const y=v=>top+((hi-v)/(hi-lo))*(bottom-top);
  const path=points.map((p,i)=>(i?'L':'M')+`${x(i)},${y(p.equity)}`).join(' ');
  const maxDD=Math.min(...points.map(p=>p.drawdown));
  return <figure className="tm-equity-chart">
    <figcaption><strong>{title}</strong><span>{points.length} trades · résultat cumulé : {running.toFixed(2)}R · drawdown observé : {maxDD.toFixed(2)}R</span></figcaption>
    <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-label={`Courbe de capital terminant à ${running.toFixed(2)} R`}>
      {[0,1,2,3,4].map(i=>{const v=hi-(hi-lo)*i/4;return <g key={i}><line x1={left} x2={width-right} y1={y(v)} y2={y(v)} className="tm-chart-gridline"/><text x={left-8} y={y(v)+4} textAnchor="end" className="tm-chart-axis">{v.toFixed(1)}R</text></g>;})}
      <line x1={left} x2={width-right} y1={y(0)} y2={y(0)} stroke="var(--tm-muted)" strokeDasharray="4 4"/>
      <path d={path} fill="none" stroke="var(--tm-gold)" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round"/>
      {points.map((p,i)=><circle key={i} cx={x(i)} cy={y(p.equity)} r="2.6" fill="var(--tm-gold)"><title>{`Trade ${p.trade}: ${p.r>=0?'+':''}${p.r}R, cumul ${p.equity.toFixed(2)}R`}</title></circle>)}
      <text x={left} y={height-12} className="tm-chart-axis">Trade 1</text>
      <text x={width-right} y={height-12} textAnchor="end" className="tm-chart-axis">Trade {points.length}</text>
    </svg>
    <p className="tm-chart-disclaimer">Exemple pédagogique : la séquence des gains et pertes modifie le drawdown, même lorsque le résultat final est identique. Les résultats passés ne prédisent pas les résultats futurs.</p>
  </figure>;
}
