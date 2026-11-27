# Portfolio de Nina Carducci

Projet 4 OpenClassrooms consacré au débogage, aux performances, au référencement et à l’accessibilité d’un portfolio de photographie.

## Lancer le site

Depuis la racine du dépôt, lancer `python -m http.server 5500`, puis ouvrir `http://localhost:5500/` dans un navigateur.

`main` contient le projet fourni. `dev` est la branche de travail par défaut et contient un commit par étape validée.

## Vérifications

Le [dossier Rapport](Rapport/README.md) réunit les livrables de chaque étape, le rapport d’intervention final avec le cahier de recette et les preuves d’audit.

- [Audit initial](docs/audit-initial.md), [plan d’optimisation](docs/plan-optimisation.md) et [mesures de l’étape performances](docs/optimisations-performance.md).
- Lighthouse en mode ordinateur après l’étape accessibilité : performances 99/100, accessibilité 100/100 et SEO 100/100. [Audit initial](docs/audits/lighthouse-01-initial.html) · [Audit après corrections](docs/audits/lighthouse-07-accessibilite.html)
- WAVE détecte zéro erreur et zéro erreur de contraste, sur la page et avec la modale ouverte. [Capture initiale](docs/audits/wave-01-initial.png) · [Capture après corrections](docs/audits/wave-07-accessibilite.png)
- Le test Google en mode Code valide un établissement local et une organisation. Le validateur Schema.org détecte un `LocalBusiness` avec zéro erreur et zéro avertissement. [Test Google](https://search.google.com/test/rich-results/result?id=z8cmpMiIWAZDhVUMnGSisw&hl=fr) · [Capture Schema.org](docs/audits/schema-org-resultat.png)
- Les filtres, la navigation circulaire, le carrousel, les libellés des champs, le lien d’accès direct et le retour du focus après fermeture de la modale ont été vérifiés sur ordinateur et mobile.
