# Plan d’optimisation du portfolio

Les priorités viennent de l’audit du code fourni et des constats WAVE. L’audit OpenClassrooms sous Lighthouse 11.4 confirme que le poids des images et le chargement des ressources bloquantes dominent les problèmes de performance.

| Priorité | Modifications prévues | Vérification |
| --- | --- | --- |
| 1. Performances | Convertir les photos en WebP, choisir des tailles adaptées au carrousel et à la galerie, charger les images hors écran à la demande et privilégier la première diapositive. Réserver les dimensions des images, charger les scripts en différé et utiliser les fichiers Bootstrap minifiés. Héberger les dépendances et polices localement. | Lighthouse en mode ordinateur, score d’au moins 90. Comparer le poids transféré et le LCP avec l’audit initial. |
| 2. SEO technique | Donner à la page un titre et une description, déclarer sa langue, réorganiser les titres et les zones HTML, renseigner les alternatives des photos et le nom du lien Instagram. | Lighthouse en mode ordinateur, score SEO d’au moins 90. |
| 3. SEO local et réseaux sociaux | Structurer les coordonnées et les horaires de réponse téléphonique avec Schema.org. Ajouter les balises Open Graph et Twitter Card avec une image de partage. | Tester le HTML dans l’outil Google de résultats enrichis et vérifier les métadonnées. |
| 4. Accessibilité | Associer les libellés aux champs, corriger les contrastes, rendre les filtres et la galerie utilisables au clavier, gérer le focus de la modale et donner un contrôle sur le défilement du carrousel. | Lighthouse, score d’au moins 90. WAVE avec zéro erreur et zéro erreur de contraste. Vérifier le clavier sur ordinateur et mobile. |
