# CRUD de Usuários

Aplicação web para gerenciamento de usuários (Create, Read, Update e Delete), desenvolvida como atividade prática individual integrando Front-end, Back-end e Banco de Dados.

O back-end segue a organização em camadas do projeto de referência [rocketseat-education/05-nest-clean](https://github.com/rocketseat-education/05-nest-clean): o domínio (entidades, contratos e casos de uso) não conhece o framework nem o banco, e a infraestrutura (NestJS, Prisma, HTTP) apenas implementa esses contratos.

**Repositório:** _[(Link do Repositório)](https://github.com/pedrohp2205/residencia4atv1)_

## Tecnologias utilizadas

### Back-end
- **NestJS 11** + **TypeScript**
- **Prisma ORM 6** (migrations e acesso ao banco)
- **Zod** (validação dos dados de entrada e das variáveis de ambiente)
- **Vitest** (testes unitários dos casos de uso)

### Front-end
- **React 19** + **TypeScript**
- **Vite** (build e servidor de desenvolvimento)
- **Axios** (comunicação com a API)
- **Zod** (validação dos formulários)
- **CSS** puro e responsivo

### Banco de dados
- **PostgreSQL 16** (executado via **Docker Compose**)

## Como executar o projeto

### Pré-requisitos
- Node.js 20 ou superior
- Docker e Docker Compose

### 1. Banco de dados

Na raiz do projeto:

```bash
docker compose up -d
```

Sobe um PostgreSQL na porta **5433** com o banco `crud_usuarios` já criado.

### 2. Back-end

```bash
cd api
npm install
cp .env.example .env
npx prisma migrate dev
npm run start:dev
```

A API fica disponível em **http://localhost:3333**.

O comando `prisma migrate dev` aplica a migration que cria a tabela `users`.

### 3. Front-end

Em outro terminal:

```bash
cd web
npm install
cp .env.example .env
npm run dev
```

A aplicação fica disponível em **http://localhost:5173**.

### Testes

```bash
cd api
npm test
```

## Estrutura da aplicação

```
.
├── docker-compose.yml           # Banco de dados PostgreSQL
├── api/                         # Back-end (API REST)
│   ├── prisma/
│   │   ├── schema.prisma        # Modelo de dados
│   │   └── migrations/          # Scripts SQL gerados pelo Prisma
│   ├── src/
│   │   ├── core/                # Blocos genéricos (entidade base, erros, utilitários)
│   │   ├── domain/users/
│   │   │   ├── enterprise/      # Entidade User (regras da entidade)
│   │   │   └── application/
│   │   │       ├── repositories/    # Contrato do repositório (abstração)
│   │   │       └── use-cases/       # Casos de uso + testes unitários
│   │   └── infra/
│   │       ├── database/prisma/ # Implementação do repositório com Prisma
│   │       ├── http/            # Controllers, presenters, validação e erros HTTP
│   │       └── env/             # Validação das variáveis de ambiente
│   └── test/                    # Repositório in-memory e fábricas usados nos testes
└── web/                         # Front-end (React + Vite)
    └── src/
        ├── components/          # Tabela, formulário, modal e confirmação
        ├── schemas/             # Schema Zod do formulário
        ├── services/            # Cliente Axios e chamadas da API
        ├── utils/               # Máscaras e validação de CPF
        └── styles/              # Estilos globais
```

## Banco de dados

### Modelo

Tabela `users`:

| Campo | Tipo | Restrições |
|---|---|---|
| `id` | UUID | Chave primária |
| `name` | TEXT | NOT NULL |
| `email` | TEXT | NOT NULL, UNIQUE |
| `cpf` | TEXT | NOT NULL, UNIQUE (somente dígitos) |
| `phone` | TEXT | NOT NULL (somente dígitos) |
| `birth_date` | DATE | NOT NULL |
| `created_at` | TIMESTAMP | NOT NULL, padrão `CURRENT_TIMESTAMP` |
| `updated_at` | TIMESTAMP | Preenchido apenas na edição |

### Script SQL

O script de criação da tabela é gerado e versionado pelo Prisma em:

```
api/prisma/migrations/20260817220251_create_users_table/migration.sql
```

Ele é aplicado automaticamente pelo comando `npx prisma migrate dev`. Para aplicar as migrations em um ambiente já existente (produção), use `npx prisma migrate deploy`.

## API REST

Base: `http://localhost:3333`

| Método | Rota | Descrição | Sucesso |
|---|---|---|---|
| `POST` | `/users` | Cadastra um usuário | `201` |
| `GET` | `/users` | Lista usuários (`?page`, `?perPage`, `?q`) | `200` |
| `GET` | `/users/:id` | Consulta um usuário pelo ID | `200` |
| `PUT` | `/users/:id` | Atualiza um usuário | `200` |
| `DELETE` | `/users/:id` | Exclui um usuário | `204` |

### Códigos de erro

| Código | Situação |
|---|---|
| `400` | Dados inválidos, CPF inválido ou ID fora do formato UUID |
| `404` | Usuário não encontrado |
| `409` | E-mail ou CPF já cadastrado |

### Exemplo de cadastro

```bash
curl -X POST http://localhost:3333/users \
  -H 'Content-Type: application/json' \
  -d '{
    "name": "Ana Beatriz Souza",
    "email": "ana.souza@exemplo.com",
    "cpf": "529.982.247-25",
    "phone": "(81) 98888-7777",
    "birthDate": "1998-04-12"
  }'
```

Resposta:

```json
{
  "user": {
    "id": "792925bf-e99e-4e39-a127-93e108ed917d",
    "name": "Ana Beatriz Souza",
    "email": "ana.souza@exemplo.com",
    "cpf": "52998224725",
    "phone": "81988887777",
    "birthDate": "1998-04-12",
    "createdAt": "2026-08-17T22:23:18.745Z",
    "updatedAt": null
  }
}
```

### Erro de validação

```json
{
  "statusCode": 400,
  "message": "Dados inválidos.",
  "errors": [
    { "field": "email", "message": "E-mail inválido." },
    { "field": "cpf", "message": "O CPF deve conter 11 dígitos." }
  ]
}
```

## Regras de negócio

- CPF validado pelos dígitos verificadores, tanto no front-end quanto na API.
- E-mail e CPF são únicos; na edição, a verificação ignora o próprio registro.
- Data de nascimento precisa ser anterior à data atual.
- Telefone precisa ter DDD mais 8 ou 9 dígitos.
- CPF, telefone e e-mail são normalizados antes de gravar (apenas dígitos e e-mail em minúsculas).
- `updated_at` é preenchido somente quando o registro é editado.

## Funcionalidades do front-end

- Listagem paginada com busca por nome, e-mail ou CPF.
- Cadastro e edição no mesmo formulário, com máscaras de CPF e telefone.
- Exclusão com diálogo de confirmação.
- Validação dos campos obrigatórios antes do envio e exibição dos erros retornados pela API.
- Layout responsivo: em telas pequenas a tabela vira uma lista de cartões.
