import React, {useState} from 'react';
import PriceChart from './PriceChart';

/** Chart-first exercise with feedback; never presents a chart as a live signal. */
export default function ChartChallenge({title, prompt, candles, levels = [], zones = [], markers = [], options = [], answer, explanation}) {
  const [choice, setChoice] = useState(null);
  const [revealed, setRevealed] = useState(false);
  return (
    <section className="tm-chart-challenge">
      <div className="tm-chart-challenge-head">
        <span className="tm-kicker">Atelier graphique · À vous de jouer</span>
        <h3>{title || 'Lire le graphique'}</h3>
        <p>{prompt}</p>
      </div>
      <PriceChart candles={candles} levels={levels} zones={zones} markers={markers}/>
      <fieldset className="tm-chart-options" disabled={revealed}>
        <legend>Quelle lecture est la plus rigoureuse ?</legend>
        {options.map((option, i) => <label key={i} className={choice === i ? 'is-selected' : ''}>
          <input type="radio" name="tm-chart-answer" checked={choice === i} onChange={() => setChoice(i)}/>
          <span>{option}</span>
        </label>)}
      </fieldset>
      <div className="tm-chart-challenge-actions">
        <button type="button" className="button button--primary" disabled={choice === null || revealed} onClick={() => setRevealed(true)}>Vérifier ma lecture</button>
        <button type="button" className="button button--secondary" onClick={() => {setChoice(null);setRevealed(false);}}>Recommencer</button>
      </div>
      {revealed && <div className={choice === answer ? 'tm-chart-feedback is-correct' : 'tm-chart-feedback is-review'} role="status">
        <strong>{choice === answer ? 'Bonne analyse.' : 'Analyse à revoir.'}</strong>
        <p>{explanation}</p>
      </div>}
      <p className="tm-chart-disclaimer">Exercice pédagogique sur données synthétiques, pas une recommandation ni un signal de marché.</p>
    </section>
  );
}
