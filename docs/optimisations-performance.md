# Optimisations de performance

## Changements mesurés

- Les photos sont converties en WebP. Le navigateur choisit une taille avec `srcset` et `sizes`. La galerie charge des vignettes carrées et récupère la version plus grande uniquement à l’ouverture de la modale.
- La première photo du carrousel reçoit la priorité de chargement. Les autres photos utilisent le chargement différé. Les dimensions des images réservent leur place dans la mise en page.
- Bootstrap utilise ses fichiers minifiés. Les scripts s’exécutent en différé dans leur ordre de dépendance. jQuery et les variantes latines des polices Inter et Spectral sont servies localement.

## Mesures Lighthouse

Mesures sur la même adresse locale sous Lighthouse 13.6.0, en mode ordinateur.

| Indicateur | Code fourni | Après l’étape performances |
| --- | ---: | ---: |
| Performance | 71/100 | 99/100 |
| LCP | 15,1 s | 0,9 s |
| Poids transféré | 30 683 Kio | 763 Kio |
| CLS | 0 | 0 |
