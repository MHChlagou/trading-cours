import React, {useMemo, useState} from 'react';

/** Position size calculator: risk budget divided by stop distance value. */
export default function RiskCalculator({initialBalance = 1000, initialRisk = 0.5, initialStop = 20, valuePerPoint = 1, currency = '€'}) {
  const [balance,setBalance] = useState(initialBalance);
  const [riskPct,setRiskPct] = useState(initialRisk);
  const [stop,setStop] = useState(initialStop);
  const [pointValue,setPointValue] = useState(valuePerPoint);
  const result = useMemo(() => {
    const risk = Math.max(0,balance) * Math.max(0,riskPct) / 100;
    const size = stop > 0 && pointValue > 0 ? risk / (stop * pointValue) : 0;
    return {risk,size,exposure: size * stop * pointValue};
  },[balance,riskPct,stop,pointValue]);
  const number = (v) => new Intl.NumberFormat('fr-FR',{maximumFractionDigits:2}).format(v);
  return <section className="tm-risk-calculator">
    <div><span className="tm-kicker">Outil pédagogique</span><h3>Calculateur de risque et de taille</h3></div>
    <div className="tm-risk-fields">
      <label>Capital ({currency})<input type="number" min="0" value={balance} onChange={e=>setBalance(Number(e.target.value))}/></label>
      <label>Risque par trade (%)<input type="number" min="0" max="100" step="0.1" value={riskPct} onChange={e=>setRiskPct(Number(e.target.value))}/></label>
      <label>Distance du stop (points)<input type="number" min="0" step="0.1" value={stop} onChange={e=>setStop(Number(e.target.value))}/></label>
      <label>Valeur par point et par unité ({currency})<input type="number" min="0" step="0.01" value={pointValue} onChange={e=>setPointValue(Number(e.target.value))}/></label>
    </div>
    <div className="tm-risk-results">
      <div><span>Budget de risque</span><strong>{number(result.risk)} {currency}</strong></div>
      <div><span>Taille théorique</span><strong>{number(result.size)} unité(s)</strong></div>
      <div><span>Perte au stop (hors coûts)</span><strong>{number(result.exposure)} {currency}</strong></div>
    </div>
    <p className="tm-chart-disclaimer">Modèle simplifié : vérifiez la valeur réelle du pip/point, la devise du compte, le contrat, le spread, les commissions, le slippage et les règles d'arrondi de votre courtier. Le résultat n'est pas un ordre à exécuter.</p>
  </section>;
}
