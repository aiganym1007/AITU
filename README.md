# AITU

## Local development

Install dependencies once in the project root and in `server`:

```powershell
npm install
cd server
npm install
```

Create `server/.env` from `server/env.example` and set `GEMINI_API_KEY` and
`JWT_SECRET`.

From the project root, start the frontend and API together:

```powershell
npm run dev
```

Vite serves the frontend at `http://localhost:5173` and proxies `/api` requests
to the API on port `3001`. Press `Ctrl+C` to stop both processes.

To run either process by itself, use `npm run dev:web` or `npm run dev:api`
from the project root.

## Production deployment

The GitHub Pages workflow deploys only the frontend. Deploy the API separately
using the root `render.yaml` Blueprint on Render. When prompted, enter
`GEMINI_API_KEY` from Google AI Studio; Render generates `JWT_SECRET`.
`FRONTEND_ORIGIN` is set to the GitHub Pages origin in the Blueprint.

After Render creates the API service, add a repository Actions variable named
`VITE_API_URL` with the service URL (for example,
`https://aitu-api.onrender.com`) under **Settings → Secrets and variables →
Actions → Variables**. Then rerun the GitHub Pages workflow so the frontend
build uses that URL. Do not put `GEMINI_API_KEY` in GitHub Pages variables or
frontend code.

The API currently stores user data in SQLite. Render's default filesystem may
not persist across restarts or redeploys; configure persistent storage or a
managed database before relying on long-term user data.
