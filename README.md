# oCoffee – Site Vitrine pour une Boutique de Café

**oCoffee** est un site vitrine fictif pour une boutique de café haut de gamme, développé dans le cadre de ma formation de Concepteur Développeur d'Applications chez [O'Clock](https://oclock.io/formations/concepteur-application-web-ia).

🔗 **Voir la démo (bientôt disponible)**

## 🎯 Objectifs du Projet

Ce projet a été réalisé dans le cadre de ma formation afin de **renforcer mes compétences techniques et méthodologiques** en un temps limité (3 jours). Voici les objectifs pédagogiques et professionnels visés :

---

### Objectifs Pédagogiques

#### 1. Maîtrise des Concepts de Base de Données

+ **Conception de modèles de données** :
  + Réaliser un **Modèle Conceptuel de Données (MCD)** pour structurer les informations.
  + Transformer le MCD en **Modèle Logique (MLD)** et **Modèle Physique (MPD)**.
  + Comprendre les relations entre les entités (ex : cafés, pays, caractéristiques).
+ **Implémentation avec PostgreSQL** :
  + Créer une base de données relationnelle à partir du MPD.
  + Écrire des requêtes SQL pour manipuler les données (CRUD).

#### 2. Développement d’une Architecture MVC

+ **Comprendre le pattern MVC** :
  + Séparer la logique métier (Modèles), l’interface utilisateur (Vues), et les interactions (Contrôleurs).
  + Structurer un projet **Node.js** avec **Express** en suivant ce pattern.
+ **Création de vues dynamiques** :
  + Utiliser **EJS** pour générer des pages dynamiques à partir des données.
  + Intégrer des données issues de la base ou d’un fichier JSON.

#### 3. Gestion des Erreurs et Expérience Utilisateur

+ **Créer des pages d’erreur personnalisées** (404, 500) pour améliorer la navigation.
+ **Implémenter des mécanismes de gestion d’erreurs** dans les contrôleurs.
+ **Valider les entrées utilisateur** pour éviter les erreurs côté serveur.

#### 4. Responsive Design et Accessibilité

+ **Adapter le design pour tous les écrans** (mobile, tablette, desktop) avec CSS et les media queries.
+ **Respecter les bonnes pratiques d’accessibilité** (contraste des couleurs, balises sémantiques).

---

### Compétences Professionnelles Acquises

#### 1. Organisation et Gestion de Projet

+ **Découper un projet en tâches gérables** avec un tableau Kanban (GitHub Projects).
+ **Prioriser les fonctionnalités** en fonction des contraintes de temps.
+ **Documenter son travail** (README, commentaires dans le code).

#### 2. Développement Full-Stack

+ **Backend** :
  + Configurer un serveur **Express.js** et gérer les routes.
  + Se connecter à une base de données **PostgreSQL** avec le module `pg`.
  + Écrire des requêtes SQL pour récupérer et manipuler des données.
+ **Frontend** :
  + Créer des **vues dynamiques** avec EJS.
  + Styliser les pages avec **CSS** et rendre le design responsive.

#### 3. Résolution de Problèmes Techniques

+ **Déboguer des erreurs courantes** (ex : chemins des fichiers statiques, connexions à la base de données).
+ **Rechercher des solutions** dans la documentation, sur des forums et au besoin l'IA.
+ **Adapter son code** en fonction des retours d’erreur.

#### 4. Préparation pour des Fonctionnalités Avancées

+ **Comprendre les bases pour ajouter des fonctionnalités futures** :
  + Intégration de cartes interactives (Leaflet).
  + Envoi d’emails (EmailJS).
  + Gestion de fichiers (Multer pour les images).
+ **Se familiariser avec le déploiement** d’une application Node.js (ex : Render).

### Comment j'ai procédé

En parallèle de ma formation je rédige un Blog afin de partager comment se déroule ma reconversion professionnelle en tant que développeur.

J'y ai partagé toute la réalisation de ce projet. Le projet est consultable ici 👉 [Blog oCOffee](https://yoannmis.github.io/my-journey/blog/#saison-b-semaine-4-episode-3-projet-en-autonomie-ocoffee).

---

## 📌 À propos du projet

oCoffee est une application web permettant aux clients de découvrir les cafés proposés par la boutique **oCoffee**, située à Hauts-de-Cloques. Le site propose :

+ Une **page d'accueil** présentant l'ambiance et les valeurs de la boutique.
+ Un **catalogue interactif** des cafés disponibles.
+ Une **page de détail** pour chaque café, avec ses caractéristiques et son origine.
+ Une **page "Où nous trouver ?"** avec une carte interactive pour localiser la boutique.

Ce projet a été réalisé en utilisant une **architecture MVC**, une base de données **PostgreSQL**, et le framework **Express.js**.

---

## 🛠 Technologies utilisées

### Frontend

+ **EJS** : Moteur de template pour générer les vues dynamiques.
+ **CSS3** : Stylisation des pages avec une approche responsive.
+ **[Leaflet](https://leafletjs.com/)** : Intégration de cartes interactives (à venir).

### Backend

+ **Node.js** : Environnement d'exécution pour le serveur.
+ **Express.js** : Framework pour gérer les routes et les requêtes HTTP.
+ **PostgreSQL** : Base de données relationnelle pour stocker les informations sur les cafés.

### Outils

+ **GitHub Projects** : Gestion des tâches avec un tableau Kanban.
+ **[Mocodo](https://www.mocodo.net/)** : Modélisation des données (MCD/MLD/MPD).
+ **Render** : Hébergement et déploiement (à venir).

---

## 📂 Structure du projet

```bash
📂ocoffee/
│
├── 📂data/                  # Scripts SQL et données d'exemple
│   ├── create_db.sql      # Script de création de la base de données
│   └── coffee-sample-data.json  # Échantillon de données tests
│
├── 📂docs/                  # Documents pour la gestion du projet
│   └── 📂project-design/     # Wireframes, users stories
│
├── 📂public/                # Fichiers statiques
│   ├── 📂css/               # Feuilles de style
│   ├── 📂images/            # Images du site
│   └── 📂js/                # Scripts côté client
│
├── 📂src/                   # Code source
│   ├── 📂controllers/       # Logique métier
│   ├── 📂models/            # Interactions avec la base de données
│   ├── 📂routers/           # Gestion des routes
│   └── 📂views/             # Templates EJS
│
├── index.js               # Point d'entrée de l'application
├── package.json           # Dépendances et scripts npm
├── .env.example           # Exemple de variables d'environnement
└── README.md              # Documentation du projet
```

---

## ⚙️ Installation et utilisation

### Prérequis

+ [Node.js](https://nodejs.org/) (v24.11.0 ou supérieure)
+ [PostgreSQL](https://www.postgresql.org/) (v16.11 ou supérieure)
+ [Express](https://expressjs.com/) (v5.1.0 ou supérieure)
+ [EJS](https://ejs.co/) (v3.1.10 ou supérieure)
+ Un client PostgreSQL (ex: `psql`)

### Étapes d'installation

1. **Cloner le dépôt** :

   ```bash
   git clone git@github.com:YoannMis/oCoffee.git  # SSH
   cd oCoffee
   ```

2. **Installer les dépendances** :

   ```bash
   npm install
   ```

3. **Configurer la base de données avec le client de base de données `psql` de PostgreSQL** :
    + Seconnecter à PostegreSQL en tant que ***Super Utilisateur*** avec le client `psql` :

        ```bash
        sudo -i -u postgres psql
        ```

        Output :
        
        ```bash
        postgres=#
        ```

    + Créer un utilisateur :

        ```bash
        CREATE USER <nom_utilisateur> WITH PASSWORD <'mot_de_passe'>;
        ```

        Output :
        
        ```bash
        CREATE ROLE
        ```

    + Créer une base de données PostgreSQL nommée `ocoffee` à rattacher à l'utilisateur créé :

        ```bash
        CREATE DATABASE <nom_base_de_données> OWNER <nom_utilisateur>;
        ```

        Output :
        
        ```bash
        CREATE DATABASE
        ```

    + Tester la connexion à base de données :  
        Se déconnecter du Super Utilisateur avec la commande `\q`ou `CTRL + D`.  
        Puis lancer la commande suivante pur se connecter à la base de donnée avec l'utilisateur créé précédemment :

        ```bash
        psql -U <nom_utilisateur> -d <nom_base_de_données>
        ```
        
        Output :
        
        ```bash
        Mot de passe pour l\'utilisateur <nom_utilisateur> :  <taper_le_mot_de_passe_ici>
        ```

        Si l'authentification a réussi avec `<nom_utilisateur>`=ocoffee:

        ```bash
        ocoffee=>
        ```

    + Exécuter le script SQL pour créer les tables dans la BDD qu'on a créée. Se déconnecter de l'utilisateur et lancer la commande suivante dans le terminal :

        ```bash
        psql -U <nom_utilisateur> -d <nom_base_de_données> -f <chemin_du_script_SQL>
        ```

        Output :
        
        ```bash
        Mot de passe pour l\'utilisateur <nom_utilisateur> :  <taper_le_mot_de_passe_ici>
        ```

        Si l'authentification a réussi :

        ```bash
        DROP TABLE
        DROP TABLE
        DROP TABLE
        DROP TABLE
        CREATE TABLE
        CREATE TABLE
        CREATE TABLE
        CREATE TABLE
        INSERT 0 16
        INSERT 0 14
        INSERT 0 16
        INSERT 0 16
        ```

4. **Configurer les variables d'environnement** :

   Copier le fichier `.env.example` en `.env` et y ajouter les informations de connexion à la base de données :

     ```env
     PORT=3000
     POSTGRES_CONNECTION_STRING=postgresql://[user[:password]@][host][:port][/dbname]
     ```

5. **Démarrer l'application** :

   ```bash
   npm start
   ```

   L'application sera accessible à l'adresse `http://localhost:3000`.

---

## 🎯 Fonctionnalités

### Pour les visiteurs

+ **Parcourir le catalogue** des cafés disponibles.
+ **Voir les détails** de chaque café (origine, caractéristiques, prix).
+ **Localiser la boutique** grâce à une carte interactive.

### Pour les administrateurs (à venir)

+ Ajouter/modifier/supprimer des cafés via une interface d'administration.
+ Gérer les images des cafés avec [Multer](https://www.npmjs.com/package/multer/v/3.0.0-alpha.1).

---

## 📦 Base de données

### Schéma

Le projet utilise une base de données PostgreSQL avec les tables suivantes :

+ `countries` : Pays d'origine des cafés.
+ `coffees_attributes` : Caractéristiques des cafés (intensité, notes de dégustation).
+ `coffees` : Informations sur les cafés (nom, prix, disponibilité).
+ `coffees_have_countries` : Table de liaison entre cafés et pays.

**MCD**

![MCD](./data/db-design/assets/mcd.png)

**MLD**

![MLD](./data/db-design/assets/mld.png)

### Exemple de requêtes

```sql
-- Récupérer tous les cafés
SELECT * FROM coffees;

-- Récupérer un café par sa référence
SELECT * FROM coffees WHERE coffee_ref = 100955890;
```

---

## 📸 Captures d'écran

### Page d'accueil

![Page d'accueil](public/images/screenshot-home.png)

### Page catalogue

![Page catalogue](public/images/screenshot-catalogue.png)

### Page de détail d'un café

![Page de détail](public/images/screenshot-coffee-detail.png)

---

## 🔧 Configuration et personnalisation

### Variables d'environnement

| Variable                     | Description                           |
|:----------------------------:|:-------------------------------------:|
| `POSTGRES_CONNECTION_STRING` | URL de connexion à la base de données |
| `PORT`                       | Port sur lequel l'application écoute  |

### Personnalisation

+ **Styles CSS** : Modifie les fichiers dans `public/css/` pour adapter le design.
+ **Données** : Ajoute ou modifie les cafés directement dans la base de données.

---

## 🚀 Améliorations futures

Voici les fonctionnalités que je prévois d'ajouter :

+ [ ] **Formulaire de contact** avec envoi d'email (EmailJS).
+ [ ] **Interface d'administration** pour gérer les cafés.
+ [ ] **Déploiement** sur un PaaS comme [Render](https://render.com/).
+ [ ] **Fonctionnalité de recherche** dans le catalogue.

---
