# ClinicFlow CRM

ClinicFlow é um CRM para clínicas médicas com foco em centralização de leads, funil de conversão em Kanban, agenda médica e atendimento automatizado via WhatsApp com suporte de IA.

## Estrutura inicial

- **Backend (Node.js + Express)**: API base para leads e métricas do dashboard.
- **Banco de dados (MySQL 8+)**: migrations versionadas e tabelas normalizadas para leads, mensagens, agenda e histórico de Kanban.

## Como iniciar o backend

```bash
cd backend
cp .env.example .env
npm install
npm run dev
```

## Migrations

As migrations ficam em `database/migrations`. Aplique o SQL manualmente no MySQL.

## Endpoints iniciais

- `GET /health`
- `GET /leads?q=&status=`
- `POST /leads`
- `PUT /leads/:id`
- `DELETE /leads/:id`
- `GET /dashboard`

## Frontend (React via CDN)

```bash
cd frontend
npm run dev
```

Abra `http://localhost:5173` para visualizar o dashboard.
