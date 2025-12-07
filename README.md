# oCoffee – Site Vitrine pour une Boutique de Café

**oCoffee** est un site vitrine pour une boutique de café haut de gamme, développé dans le cadre d'une formation en développement web. Ce projet met en avant une sélection de cafés issus du commerce équitable et durable, avec une attention particulière portée sur l'accessibilité, l'écologie et l'expérience utilisateur.

🔗 **Voir la démo (bientôt disponible)**

---

## 📌 À propos du projet

oCoffee est une application web permettant aux clients de découvrir les cafés proposés par la boutique **Les frères Pepper**, située à Hauts-de-Cloques. Le site propose :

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
+ **Mocodo** : Modélisation des données (MCD/MLD/MPD).
+ **Render** : Hébergement et déploiement (à venir).

---

## 📂 Structure du projet

```bash
📂ocoffee/
│
├── 📂data/                  # Scripts SQL et données d'exemple
│   ├── create_db.sql      # Script de création de la base de données
│   └── coffee-sample-data.json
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

3. **Configurer la base de données** :
   + Créer une base de données PostgreSQL nommée `ocoffee` :

     ```bash
     createdb oCoffee
     ```

   + Exécuter le script SQL pour créer les tables :

     ```bash
     psql -d oCoffee -f data/create_db.sql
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
