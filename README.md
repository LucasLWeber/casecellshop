# CaseCellShop

Aplicação de e-commerce para venda de capinhas para celular, desenvolvida como desafio técnico Full Stack.

## Stack

| Camada | Tecnologia |
|--------|-----------|
| Back-end | Node.js 22 · NestJS · TypeScript |
| Front-end | React 19 · TypeScript · Vite · Tailwind CSS |
| Containerização | Docker · Docker Compose |

---

## Requisitos

- [Docker](https://docs.docker.com/get-docker/) 24+
- [Docker Compose](https://docs.docker.com/compose/install/) 2.20+ (já incluso no Docker Desktop)

---

## Executando com Docker

Na raiz do projeto, execute:

```bash
docker compose up --build
```

Aguarde o build das duas imagens. Quando concluído, acesse:

| Serviço | URL |
|---------|-----|
| Frontend | http://localhost:5173 |
| API (backend) | http://localhost:3000 |

Para encerrar:

```bash
docker compose down
```

---

## Executando localmente (sem Docker)

**Pré-requisito:** Node.js 22+

### Backend

```bash
cd backend
npm install
npm run start:dev
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

---

## Estrutura do projeto

```
casecellshop/
├── backend/     # API REST (NestJS) — porta 3000
├── frontend/    # SPA (React + Vite) — porta 5173
├── docs/        # Documentação de arquitetura e cenários de teste
└── docker-compose.yml
```
