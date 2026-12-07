# LordReader — feuille de route

Les tâches sont classées par priorité et par dépendance. Avancer dans l'ordre des priorités, sans commencer une fonctionnalité qui dépend d'une tâche non terminée.

## P0 — Fondations et première version utilisable

### Architecture et qualité

- [ ] Remplacer les écrans de démonstration Expo par les écrans LordReader.
- [ ] Définir les types métier partagés : livre, progression, signet, note, collection et préférences.
- [ ] Organiser le code en modules cohérents (`app`, `components`, `database`, `hooks`, `services`, `store`, `types`, `utils`).
- [ ] Documenter les conventions de nommage et les responsabilités entre écrans, services, base de données et stores.
- [ ] Configurer les variables d'environnement nécessaires sans inclure de secrets dans l'application.

### Base de données et stockage local

- [ ] Initialiser SQLite et gérer proprement l'ouverture, les erreurs et la fermeture de la base.
- [ ] Mettre en place des migrations versionnées et testées.
- [ ] Créer la table `books` : identifiant, titre, auteur, description, couverture, chemin local, format, date d'ajout.
- [ ] Créer la table `progress` : livre, emplacement/page, pourcentage et date de mise à jour.
- [ ] Créer la table `favorites` avec une contrainte d'unicité sur le livre.
- [ ] Créer les tables `collections` et `collection_books`.
- [ ] Créer les tables `bookmarks` et `notes`.
- [ ] Définir les clés étrangères, index et règles de suppression en cascade appropriés.
- [ ] Implémenter les opérations CRUD de livres, favoris, collections, signets et notes.
- [ ] Ajouter des tests aux migrations et aux opérations principales de la base.

### Gestion des fichiers et bibliothèque

- [ ] Importer des fichiers EPUB et PDF depuis le sélecteur de documents.
- [ ] Valider le type, l'extension et les erreurs d'accès au fichier.
- [ ] Copier les livres dans un emplacement local persistant et gérer les doublons.
- [ ] Lire les métadonnées et les couvertures EPUB.
- [ ] Lire les informations de base des PDF.
- [ ] Permettre de supprimer un livre et ses données liées sans laisser de fichier orphelin.
- [x] Créer l'écran Bibliothèque de démonstration avec affichage en liste ou en grille, recherche locale par titre/auteur/format et filtres.
- [ ] Ajouter le tri de la bibliothèque par date, titre et auteur.
- [ ] Ajouter des états de chargement, erreur, bibliothèque vide et absence de résultats.

### Lecture PDF et EPUB

- [ ] Créer l'écran Lecteur et charger le livre sélectionné.
- [ ] Afficher un PDF et permettre la navigation entre les pages.
- [ ] Afficher un EPUB et permettre la navigation entre les chapitres et les positions.
- [ ] Enregistrer et restaurer la progression de lecture via SQLite.
- [ ] Ajouter les contrôles d'erreur et de chargement propres à chaque format.
- [ ] Tester l'ouverture, la reprise et la navigation de livres PDF et EPUB sur appareil.

### Navigation et expérience essentielle

- [ ] Définir les routes Expo Router pour Accueil, Bibliothèque, Lecteur, Favoris, Collections, Recherche, Paramètres et À propos.
- [ ] Construire la navigation mobile principale avec les onglets et les transitions adaptées.
- [x] Créer un composant réutilisable de carte de livre avec couverture, affichage en grille ou en liste.
- [ ] Créer les composants d'interface communs : en-tête, conteneur, modal, chargement, erreur et état vide.
- [x] Créer l'écran Accueil de démonstration avec reprise de lecture, six livres récemment ouverts et huit ajouts récents.
- [x] Centraliser vingt livres et leurs données de démonstration dans `src/constants/data.ts`, avec leurs couvertures.
- [ ] Créer les écrans Favoris et Collections, avec création, modification et suppression de collections.
- [x] Ajouter la recherche locale par titre, auteur et format.
- [ ] Vérifier les zones sûres, tailles tactiles, petits écrans et tablettes.

## P1 — État applicatif et préférences

### Gestion d'état avec Zustand

- [ ] Installer Zustand avec `npx expo install zustand` et vérifier la compatibilité avec le SDK Expo utilisé.
- [ ] Créer un store bibliothèque pour l'état d'affichage : livres chargés, statut de chargement, erreurs, filtre, tri et recherche.
- [ ] Garder SQLite comme source de vérité pour les données persistantes ; utiliser Zustand comme état réactif en mémoire et synchroniser via les services.
- [ ] Créer un store lecteur pour le livre courant, la position affichée et les préférences temporaires du lecteur.
- [ ] Enregistrer la progression durable dans SQLite plutôt que de persister le store lecteur entier.
- [ ] Créer un store de préférences pour le thème et les réglages globaux de lecture.
- [ ] Persister uniquement les préférences non sensibles avec le middleware `persist` de Zustand et un stockage compatible Expo.
- [ ] Versionner et valider les données persistées afin de gérer les migrations et valeurs invalides.
- [ ] Utiliser des sélecteurs ciblés pour limiter les rendus inutiles.
- [ ] Garder l'état local des composants (menus ouverts, champs temporaires) dans React plutôt que dans les stores globaux.
- [ ] Tester les actions, sélecteurs, persistance, réhydratation et erreurs de stockage des stores.

### Préférences et personnalisation du lecteur

- [ ] Ajouter le choix du thème global : système, clair et sombre.
- [ ] Ajouter les thèmes de lecture clair, sombre et sépia.
- [ ] Permettre de régler la taille et la police du texte EPUB.
- [ ] Ajouter le verrouillage d'orientation depuis le lecteur si pris en charge.
- [ ] Définir et implémenter la stratégie de sauvegarde automatique de la progression.
- [ ] Afficher les informations de stockage et proposer une réinitialisation confirmée des données.

### Signets, notes et collections

- [ ] Créer, modifier, supprimer et lister les signets d'un livre.
- [ ] Ajouter, modifier et supprimer des notes associées à un livre et à une position.
- [ ] Ajouter et retirer un livre des favoris, avec synchronisation immédiate avec SQLite.
- [ ] Ajouter et retirer des livres dans une collection.

## P2 — Finition et fiabilité

### Interface et accessibilité

- [ ] Ajouter les animations utiles : ouverture d'un livre, changement de page et action Favoris.
- [ ] Vérifier le contraste, les libellés accessibles, la taille des zones tactiles et l'utilisation avec lecteurs d'écran.
- [ ] Harmoniser les retours d'erreur, confirmations et états vides.
- [ ] Vérifier les interfaces sur téléphone et tablette, en modes clair et sombre.

### Recherche et statistiques

- [ ] Ajouter un historique de recherche avec possibilité de l'effacer.
- [ ] Ajouter le tri de bibliothèque par date, titre et auteur.
- [ ] Afficher le nombre de livres et les livres terminés.
- [ ] Calculer le temps de lecture et la progression globale à partir des données locales.

### Sécurité et tests

- [ ] Valider les fichiers importés et traiter les extensions et contenus inattendus.
- [ ] Gérer les permissions, accès refusés, fichiers absents et erreurs d'espace disque.
- [ ] Tester les services, hooks et stores.
- [ ] Tester les écrans et composants essentiels.
- [ ] Couvrir les parcours d'import, de lecture et de reprise EPUB/PDF.

## P3 — Publication

### Android

- [ ] Vérifier l'icône, l'écran de démarrage et les permissions déclarées.
- [ ] Vérifier les identifiants de paquet, signature et configuration de production.
- [ ] Générer et tester un build AAB de production.

### iOS

- [ ] Vérifier l'icône, l'écran de démarrage et les permissions déclarées.
- [ ] Vérifier les identifiants d'application, certificats et profils de signature.
- [ ] Générer et tester un build de production et une distribution TestFlight.

### Préparation générale

- [ ] Vérifier les profils EAS development, preview et production.
- [ ] Vérifier les canaux OTA et la compatibilité de `runtimeVersion` sur les builds distribués.
- [ ] Rédiger la politique de confidentialité et les informations de contact.
- [ ] Effectuer une validation complète sur appareils physiques avant publication.

## P4 — Évolutions ultérieures

- [ ] Ajouter la synchronisation cloud et multi-appareils.
- [ ] Ajouter l'authentification utilisateur.
- [ ] Évaluer la sauvegarde Supabase et la synchronisation des métadonnées.
- [ ] Évaluer l'upload et la synchronisation des fichiers de livres.
- [ ] Ajouter l'import de catalogues OPDS.
- [ ] Évaluer la lecture audio par synthèse vocale.
- [ ] Ajouter des statistiques avancées.
- [ ] Améliorer la gestion et la disponibilité hors ligne.
