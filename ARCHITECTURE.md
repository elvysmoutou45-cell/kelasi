# Kelasi — référence pour le développement

Le prototype React/Vite fonctionne sans backend. Les jeux d’essai sont publics dans le bundle et les modifications vivent uniquement en mémoire. Les gardes de navigation démontrent les états d’interface ; elles ne sont pas une protection de production. Ne pas charger de données authentiques dans ce prototype.

## Cible

Next.js 15 App Router, TypeScript et Tailwind ; PostgreSQL sur Neon et Better Auth. Tester l’adaptateur Cloudflare et la compatibilité de la génération PDF avant de choisir la cible de déploiement : les routes dynamiques et la génération nécessitent un runtime serveur, pas un export statique Cloudflare Pages.

## Modèle attendu

- `users`, `schools`, `classes`, `subjects`, `students`, `parent_students`, `teacher_classes`, `grades`, `absences`, `announcements`, `subscriptions`, `payments`, `access_codes`, `admin_audit_log`, `settings`.
- Prévoir des affectations enseignant–classe–matière, des appréciations élève–trimestre et des coefficients séparés pour matières et évaluations.
- Les ressources d’établissement portent un `school_id`, avec des clés étrangères composites empêchant les rattachements entre écoles. Les lectures et mutations sont filtrées côté serveur, indépendamment du client. Le parent est limité aux liens `parent_students`, l’enseignant à ses affectations, la direction à son école.
- Prévoir une authentification et des sessions administratives distinctes pour `/admin`, et appliquer la même politique aux API, exports et PDF. Révoquer les sessions en cas de suspension ; ne jamais se fier à un rôle ou un identifiant fourni par le client.
- Hacher les mots de passe avec la bibliothèque d’authentification ; configurer cookies sécurisés, expiration, vérification des téléphones, limitation des tentatives, consommation transactionnelle des invitations et récupération avec expiration/révocation.
- Faire autoriser chaque consultation et génération de bulletin côté serveur. Calculer les moyennes pondérées sans arrondi intermédiaire ; arrondir seulement à l’affichage. Classer par moyenne décroissante avec rang partagé en cas d’égalité.
- Pour l’abonnement, stocker formule, statut, début et expiration ; relire la date courante côté serveur et appliquer la formule gratuite après expiration sans suppression. Consigner les décisions de paiement manuel et l’audit administratif dans une même transaction ; aucune donnée bancaire, aucune validation automatique. Les contacts de démo doivent être remplacés par les coordonnées officielles avant lancement.
- Prévoir sauvegardes, tests de restauration et audit append-only avec acteur, action, cible, détails et horodatage. Tester les accès croisés, URL directes, comptes suspendus, invitations consommées et récupération expirée.
