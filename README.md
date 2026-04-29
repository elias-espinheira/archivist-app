# The Archivist

Monorepo for a private library cataloging app built with Expo, Express and PostgreSQL.

## Structure

- `mobile`: React Native + Expo Android app
- `backend`: Express REST API
- `database`: PostgreSQL schema
- `docs`: setup and runbook

## Backend deploy readiness

- `backend/Procfile`: optional process definition for platforms that read Procfiles
- `render.yaml`: Render Blueprint that provisions:
  - one Node web service
  - one PostgreSQL database
- `backend/src/config/database.js`: supports both `DATABASE_URL` and local `DB_*`
- `backend/src/config/env.js`: supports `RENDER_EXTERNAL_URL` and env-based config
- `mobile/src/services/api.js`: requires `EXPO_PUBLIC_API_URL`

## Deploy on Render

Where to deploy:
- Backend: Render Web Service
- Database: Render PostgreSQL

Files used in deploy:
- [render.yaml](C:/Users/ELIAS/Documents/Codex/2026-04-28/voc-um-arquiteto-de-software-s/archivist-app/render.yaml)
- [backend/Procfile](C:/Users/ELIAS/Documents/Codex/2026-04-28/voc-um-arquiteto-de-software-s/archivist-app/backend/Procfile)
- [backend/.env.example](C:/Users/ELIAS/Documents/Codex/2026-04-28/voc-um-arquiteto-de-software-s/archivist-app/backend/.env.example)

### Option 1: Blueprint deploy

1. Push this repo to GitHub.
2. Open [Render Dashboard](https://dashboard.render.com/).
3. Click `New` > `Blueprint`.
4. Select the repository that contains `render.yaml`.
5. Confirm the creation of:
   - `archivist-backend`
   - `archivist-db`
6. Wait for the deploy to finish.

### Option 2: Manual deploy

1. Push this repo to GitHub.
2. In Render, click `New` > `Postgres`.
3. Create a database named `archivist-db`.
4. In Render, click `New` > `Web Service`.
5. Select the same repository.
6. Configure:
   - Root Directory: `backend`
   - Runtime: `Node`
   - Build Command: `npm install`
   - Start Command: `npm start`
7. Add environment variables:
   - `NODE_ENV=production`
   - `PORT=3000`
   - `CLIENT_ORIGIN=*`
   - `DATABASE_URL=<Internal Database URL copied from Render Postgres>`

How to obtain the final backend URL:
- Open the Render web service `archivist-backend`
- After deploy finishes, copy the public URL shown in the service overview
- It will look like `https://archivist-backend.onrender.com`

## Mobile remote API config

Update [mobile/.env](C:/Users/ELIAS/Documents/Codex/2026-04-28/voc-um-arquiteto-de-software-s/archivist-app/mobile/.env):

```env
EXPO_PUBLIC_API_URL=https://SEU_BACKEND_ONLINE.onrender.com/api
EXPO_PUBLIC_ASSET_URL=https://SEU_BACKEND_ONLINE.onrender.com
```

The mobile app no longer falls back to `localhost` or `10.0.2.2`. It now requires `EXPO_PUBLIC_API_URL`, so it can work on any phone with internet access.

## Run backend locally

```powershell
cd archivist-app
npm.cmd run backend
```

## Run mobile locally

```powershell
cd archivist-app
npm.cmd run mobile
```

## Android APK build

```powershell
cd archivist-app\mobile
eas login
eas build:configure
eas build -p android --profile preview
```

## Backend environment for local dev

`backend/.env`

```env
NODE_ENV=development
DB_HOST=localhost
DB_PORT=5432
DB_NAME=archivist
DB_USER=postgres
DB_PASSWORD=your_postgres_password
PORT=3000
```

## Database schema for local dev

```powershell
$env:PGPASSWORD='your_postgres_password'
& 'C:\Program Files\PostgreSQL\17\bin\psql.exe' -h localhost -p 5432 -U postgres -d archivist -f database\schema.sql
```
