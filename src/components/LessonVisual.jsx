import React from 'react';

/**
 * Compact, semantic visuals for replacing long explanations with a diagram.
 * items: [{label, detail, meta, tone}]
 * kinds: flow | compare | grid | timeline | stack
 */
export default function LessonVisual({title, subtitle, kind = 'flow', items = []}) {
  if (!items.length) return null;
  const safeKind = ['flow', 'compare', 'grid', 'timeline', 'stack'].includes(kind) ? kind : 'flow';
  return (
    <figure className={`tm-lesson-visual tm-lesson-visual--${safeKind}`}>
      {(title || subtitle) && <figcaption className="tm-lesson-visual__heading">
        {title && <strong>{title}</strong>}
        {subtitle && <span>{subtitle}</span>}
      </figcaption>}
      <div className="tm-lesson-visual__items">
        {items.map((item, index) => (
          <React.Fragment key={item.label || index}>
            <div className={`tm-lesson-visual__item tm-lesson-visual__item--${item.tone || 'gold'}`}>
              {safeKind !== 'compare' && safeKind !== 'grid' && (
                <span className="tm-lesson-visual__index">{String(index + 1).padStart(2, '0')}</span>
              )}
              {item.meta && <span className="tm-lesson-visual__meta">{item.meta}</span>}
              <strong>{item.label}</strong>
              {item.detail && <span className="tm-lesson-visual__detail">{item.detail}</span>}
            </div>
            {safeKind === 'flow' && index < items.length - 1 && <span className="tm-lesson-visual__arrow" aria-hidden="true">→</span>}
            {safeKind === 'timeline' && index < items.length - 1 && <span className="tm-lesson-visual__arrow" aria-hidden="true">›</span>}
          </React.Fragment>
        ))}
      </div>
      <div className="tm-lesson-visual__foot">Schéma pédagogique — à lire avec les règles et limites du chapitre.</div>
    </figure>
  );
}
