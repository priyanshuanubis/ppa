# Deployment (Frontend + Backend Auto-Deploy)

This repo now supports auto-deployment for the full stack:

- **Frontend**: GitHub Pages via `.github/workflows/deploy-frontend.yml`
- **Backend**: Render via `.github/workflows/deploy-backend.yml` + `render.yaml`

## 1) Frontend (GitHub Pages)

1. In GitHub repo settings, enable **Pages** and set **Source** to GitHub Actions.
2. Push to `main` or `master`.
3. Workflow `Deploy Frontend to GitHub Pages` deploys the `frontend/` folder automatically.

### Configure frontend API URL

Edit `frontend/config.js`:

```js
window.PPA_CONFIG = {
  apiBase: "https://<your-backend-domain>",
};
```

Commit this change so frontend calls your deployed backend.

## 2) Backend (Render)

1. Create a new Render Web Service from this repo.
2. Use **Blueprint** (`render.yaml`) or configure docker build using `backend/Dockerfile`.
3. In GitHub repo **Secrets and variables → Actions**, add:
   - `RENDER_DEPLOY_HOOK_URL` (Render Deploy Hook URL)
4. Push to `main` or `master`.

Workflow `Deploy Backend (Render)` will trigger auto-deploy on backend-related changes.

## Notes

- GitHub can host static frontend directly (Pages), but backend requires a server host (Render in this setup).
- If you prefer Railway/Render/Fly for both frontend+backend, we can switch workflows accordingly.
