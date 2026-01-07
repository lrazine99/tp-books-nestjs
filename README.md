# Book Management API

## Prérequis

- Docker et Docker Compose
- Node.js 18+
- npm

## Démarrage

### 1. Lancer Docker

```bash
docker-compose up -d
```

Cette commande démarre :
- PostgreSQL sur le port 5432
- MailDev sur le port 1080 (interface web) et 1025 (SMTP)

### 2. Installer les dépendances

```bash
npm install
```

### 3. Configurer les variables d'environnement

Copiez `.env.example` vers `.env` et configurez les variables si nécessaire.

### 4. Lancer NestJS

```bash
npm run start:dev
```

L'application sera accessible sur `http://localhost:3000`
La documentation Swagger sera accessible sur `http://localhost:3000/api`

## Créer un compte admin

```bash
npm run create:admin -- <email> "<nom>" "<mot_de_passe>"
```

Exemple :
```bash
npm run create:admin -- admin@example.com "Admin User" "password123"
```

Le compte admin sera créé avec :
- Email vérifié automatiquement
- Rôle admin
- Prêt à l'utilisation

## Accès aux services

- API : http://localhost:3000
- Swagger : http://localhost:3000/api
- MailDev (emails) : http://localhost:1080
- PostgreSQL : localhost:5432
