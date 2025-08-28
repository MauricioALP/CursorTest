# Ecopetrol Project Approvals Portal

Monorepo scaffold for an internal Ecopetrol web application where customers request project approvals with capability-specific workflows (Analytics, AI, Power Platform, Data).

This scaffold is designed to work without running install commands on restricted devices. All configuration and source files are provided so you can clone and run `npm install` later on a permitted environment.

## Tech Stack
- Frontend: React (Vite, TypeScript), Tailwind CSS, MSAL for Azure AD B2C
- Backend: Node.js, Express, TypeScript
- Database: Azure SQL Database
- Auth: Azure AD B2C (frontend MSAL, backend JWT validation)
- Deployment: Azure Static Web Apps (frontend), Azure App Service (backend)
- CI/CD: GitHub Actions

## Repo Structure
```
frontend/
  src/
  public/
  package.json
  tsconfig.json
  vite.config.ts
  tailwind.config.js
  postcss.config.js
backend/
  src/
  package.json
  tsconfig.json
.github/workflows/
azure/
```

## Local Development (on a permitted machine)
1) Requirements:
- Node.js LTS 18+ and npm

2) Frontend
```
cd frontend
npm install
npm run dev
```

3) Backend
```
cd backend
npm install
cp .env.example .env
# Fill in Azure SQL and B2C variables in .env
npm run dev
```

## Environment Variables

Backend `.env` (see `backend/.env.example`):
- SQL_SERVER
- SQL_DATABASE
- SQL_USER
- SQL_PASSWORD
- SQL_ENCRYPT=true
- B2C_TENANT
- B2C_POLICY
- B2C_CLIENT_ID
- B2C_ISSUER
- B2C_JWKS_ENDPOINT

## Azure Deployment
- Frontend: Azure Static Web Apps. Build command `npm run build`, app folder `frontend`, output `dist`.
- Backend: Azure App Service. Node 18 LTS, start command `npm run start`.

GitHub Actions workflows provided in `.github/workflows/`.

## Branding
- Colors: Ecopetrol Green `#006341`, Yellow `#FFD100`, White `#FFFFFF` (configured in Tailwind theme).
- Place `logo.png` under `frontend/public/` and it will render in the header.

## Security & Notes
- This scaffold includes JWT validation middleware placeholders for Azure AD B2C; configure env vars in production.
- All endpoints require auth by default (adjust in `backend/src/index.ts`).
