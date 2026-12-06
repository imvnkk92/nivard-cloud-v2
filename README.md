\# nivard-cloud-v2



API backend Node.js/TypeScript déployée sur AWS avec un pipeline CI/CD automatisé.



\## Stack technique



\- \*\*Backend\*\* : Node.js / TypeScript / Express

\- \*\*Base de données\*\* : PostgreSQL (Docker)

\- \*\*Conteneurisation\*\* : Docker / Docker Compose

\- \*\*Registry\*\* : AWS ECR

\- \*\*CI/CD\*\* : GitHub Actions

\- \*\*Infrastructure\*\* : AWS EC2 (t3.micro, Amazon Linux 2023)



\## Architecture



```

GitHub → GitHub Actions → AWS ECR → EC2 (Docker)

```



\## Pipeline CI/CD



À chaque `git push` sur `main` :

1\. Build de l'image Docker

2\. Push sur AWS ECR

3\. Déploiement automatique sur EC2 via SSH



\## Endpoints



| Méthode | Route | Description |

|---|---|---|

| GET | `/health` | Vérification que l'API tourne |

| POST | `/login` | Authentification avec hash argon2id |



\## Lancer en local



```bash

docker-compose up -d

```



L'API est disponible sur `http://localhost:3000`

