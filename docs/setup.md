# Setup Guide

## Environment

- Node.js: already present
- npm: available via `npm.cmd`
- git: already present
- PostgreSQL: available for local development
- Render: recommended free hosting target for the backend

## Local PostgreSQL

PostgreSQL is installed locally and the `archivist` database already exists.

Apply the schema:

```powershell
$env:PGPASSWORD='your_postgres_password'
& 'C:\Program Files\PostgreSQL\17\bin\psql.exe' -h localhost -p 5432 -U postgres -d archivist -f database\schema.sql
```

## Local backend

```powershell
cd archivist-app\backend
npm.cmd install
npm.cmd run dev
```

## Remote backend on Render

Render docs used:
- [Web Services](https://render.com/docs/web-services)
- [Blueprint YAML Reference](https://render.com/docs/blueprint-spec)
- [Environment Variables](https://render.com/docs/environment-variables)
- [Deploy a Node Express App on Render](https://render.com/docs/deploy-node-express-app)

### Files

- [render.yaml](C:/Users/ELIAS/Documents/Codex/2026-04-28/voc-um-arquiteto-de-software-s/archivist-app/render.yaml)
- [backend/Procfile](C:/Users/ELIAS/Documents/Codex/2026-04-28/voc-um-arquiteto-de-software-s/archivist-app/backend/Procfile)

### Deploy steps

1. Push the monorepo to GitHub.
2. Open [Render Dashboard](https://dashboard.render.com/).
3. Create the backend with either:
   - `New > Blueprint` using `render.yaml`
   - or `New > Web Service` plus `New > Postgres`
4. If creating manually, use:
   - Root Directory: `backend`
   - Build Command: `npm install`
   - Start Command: `npm start`
5. Set `DATABASE_URL` from the Render Postgres connection string.
6. Wait for the deploy to finish.

### Final backend URL

After deploy, Render shows the service public URL in the backend service overview.

Example:

```text
https://archivist-backend.onrender.com
```

Use this in the Expo app:

```env
EXPO_PUBLIC_API_URL=https://archivist-backend.onrender.com/api
EXPO_PUBLIC_ASSET_URL=https://archivist-backend.onrender.com
```

## Mobile

```powershell
cd archivist-app\mobile
npm.cmd install
npm.cmd run android
```

Then replace `mobile/.env` with the deployed backend URL and restart Expo.

## EAS APK

```powershell
cd archivist-app\mobile
eas login
eas build:configure
eas build -p android --profile preview
```

Replace `expo.extra.eas.projectId` in `mobile/app.json` after `eas build:configure`.
