# Débogage de la galerie

| Anomalie | Reproduction sur la version initiale | Correction |
| --- | --- | --- |
| Fond doré du filtre | Cliquer sur Concert. Les photos se filtrent, mais le fond doré disparaît. | Transférer les classes du filtre actif au nouveau bouton sélectionné. |
| Navigation dans la modale | Depuis Concert, ouvrir la première photo puis cliquer sur Suivante ou Précédente. La photo ne change pas. | Mémoriser l’image affichée et appliquer un décalage dans la liste de la catégorie active, avec passage d’une extrémité à l’autre. |

Les versions initiale et corrigée ont été testées dans Chrome. La version corrigée passe les vérifications de filtrage et de navigation sur ordinateur et sur un écran de largeur mobile. Les effectifs attendus sont neuf photos pour Tous, deux pour Concert, trois pour Entreprises, deux pour Mariages et deux pour Portrait. Le cahier de recette figure dans le rapport d’intervention final. [Commit de débogage](https://github.com/evan-dealm/Projet-4-Nina-Carducci/commit/23f0670)
