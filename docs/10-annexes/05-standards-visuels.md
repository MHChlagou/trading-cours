---
title: "Standards visuels et pédagogiques"
description: "Règles pour produire des leçons de trading lisibles, visuelles, vérifiables et prudentes."
---

# Standards visuels et pédagogiques

Ce cours vise l'apprentissage progressif, pas la promesse de rentabilité. Les graphiques doivent aider l'élève à observer, formuler une hypothèse, définir une invalidation et mesurer les résultats.

## Le modèle pédagogique d'un chapitre

Pour chaque concept important, viser cette séquence :

1. **Définition** : une explication courte, le vocabulaire et les limites du concept.
2. **Schéma** : anatomie ou mécanisme simplifié, avec légende.
3. **Graphique de marché** : une séquence OHLC annotée, échelle lisible et contexte temporel.
4. **Contre-exemple** : faux signal, échec, invalidation ou situation où le concept n'est pas applicable.
5. **Cas pratique** : scénario complet avant / pendant / après, y compris les non-trades.
6. **Exercice actif** : graphique sans annotations, question précise, correction argumentée.
7. **Récapitulatif** : erreurs fréquentes, checklist et critères de maîtrise.

Ne pas ajouter une illustration décorative pour remplir une page. Chaque visuel doit répondre à une question pédagogique précise.

## Règles d'intégrité des graphiques

- Les données synthétiques doivent porter une mention explicite « exemple pédagogique ».
- Ne jamais présenter un schéma stylisé comme une cotation réelle, une preuve statistique ou une capture historique.
- Pour un cas historique, documenter l'instrument, le fournisseur, le fuseau horaire, l'unité de temps, la période, les ajustements et les coûts connus.
- Les annotations doivent être ancrées à la même échelle de prix et de temps que les chandeliers.
- Définir les concepts de manière reproductible. Un sweep, un BOS ou un FVG n'est pas un signal automatique.
- Montrer au moins un contre-exemple pour les concepts fréquemment surinterprétés.
- Éviter les couleurs seules : chaque état doit aussi avoir un libellé.
- Fournir une description accessible et une légende lisible sur mobile.

## Exigences pour les exercices

- Poser une seule question observable à la fois.
- Présenter les choix avant la correction.
- Expliquer pourquoi la bonne réponse est correcte et pourquoi les erreurs sont tentantes.
- Distinguer une lecture de graphique correcte d'un résultat de trade favorable : un bon processus peut produire une perte.
- Ne pas noter la rentabilité d'un exemple isolé ; évaluer la qualité du raisonnement et le respect du plan.

## Critères de passage vers le trading réel

La fin d'un module ne constitue pas une autorisation à risquer du capital. La progression doit reposer sur un playbook écrit, un échantillon de backtest suffisamment documenté, des coûts réalistes, une validation hors échantillon, une période de simulation et une conformité d'exécution mesurée. Les seuils doivent être adaptés à la stratégie et ne garantissent jamais un résultat futur.

## Composants disponibles

- PriceChart : chandeliers OHLC, niveaux, zones et marqueurs.
- ChartChallenge : exercice de lecture avec réponse différée et explication.
- RiskCalculator : calcul pédagogique du budget de risque et de la taille théorique.
- EquityCurveChart : résultat cumulé en R et drawdown observé d'une séquence.

Consulter le README pour les signatures et exemples MDX.