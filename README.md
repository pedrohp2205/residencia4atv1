# CRUD de Usuários

Aplicação web para gerenciamento de usuários (Create, Read, Update e Delete), com separação entre Front-end, Back-end e Banco de Dados.

## Tecnologias

- **Back-end:** NestJS, TypeScript, Prisma, Zod
- **Banco de dados:** PostgreSQL
- **Front-end:** React, Vite, TypeScript
- **Infra:** Docker Compose

## Estrutura

```
.
├── api/                 # Back-end (API REST em NestJS)
├── web/                 # Front-end (React + Vite)
└── docker-compose.yml   # Banco de dados PostgreSQL
```

## Como executar

### 1. Banco de dados

```bash
docker compose up -d
```

### 2. Back-end

```bash
cd api
npm install
cp .env.example .env
npx prisma migrate dev
npm run start:dev
```

API disponível em `http://localhost:3333`.

### 3. Front-end

```bash
cd web
npm install
npm run dev
```

Aplicação disponível em `http://localhost:5173`.
