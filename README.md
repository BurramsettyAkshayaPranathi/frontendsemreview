# ConnectApp Frontend

This frontend is a Vite + React app that can be deployed separately from the Spring Boot backend.

## Local development

1. Install dependencies:

```powershell
npm install
```

2. Create a local env file:

```powershell
Copy-Item .env.example .env
```

3. Set the backend URL in `frontend/.env`:

```text
VITE_API_BASE_URL=http://localhost:8080
VITE_APP_BASE_PATH=/
```

4. Start the frontend:

```powershell
npm run dev
```

## Separate frontend deployment

Use these settings on Vercel, Netlify, GitHub Pages, or any static host:

- Build command: `npm run build`
- Output directory: `dist`
- Node version: `20` or newer

### Required environment variable

```text
VITE_API_BASE_URL=https://your-backend-domain.com
```

### Optional environment variable

Set this only if your app is hosted under a subpath.

```text
VITE_APP_BASE_PATH=/connectapp/
```

Keep it as `/` for normal custom-domain or Vercel-style deployments.
