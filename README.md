# Book Management API

API de gestion de livres

npm install
```
cp .env.example .env
```


Démarrez PostgreSQL et MailDev :

docker-compose up -d
```

Cette commande démarre :
- **PostgreSQL** sur le port 5432
- **MailDev** sur le port 1080 (interface web) et 1025 (SMTP)

### 5. Lancer l'application NestJS

```bash
npm run start:dev
```

L'application sera accessible sur `http://localhost:3000`
La documentation Swagger sera accessible sur `http://localhost:3000/api`

## Créer un compte admin

Pour créer un compte administrateur, utilisez la commande suivante :

```bash
npm run create:admin -- <email> "<nom>" "<mot_de_passe>"
```

**Exemple :**

```bash
npm run create:admin -- admin@example.com "Admin User" "password123"
```

Le compte admin sera créé avec :
- Email vérifié automatiquement
- Rôle admin
- Prêt à l'utilisation immédiate
