# Deployment checklist

## Frontend

1. Push changes to `main`.
2. GitHub Actions runs `.github/workflows/deploy-pages.yml`.
3. Verify the published site at https://ankitbuilds-sec.github.io/Portfolio/.
4. Check navigation, images, project category filters, light/dark themes, and the contact email draft.

## API and chatbot

GitHub Pages cannot execute Node.js. Deploy `backend/server.js` separately on a Node host. The portfolio assistant currently has an offline fallback; its hosted OpenAI integration remains optional.

Set these server environment variables:

```text
OPENAI_API_KEY=<server-only secret>
OPENAI_MODEL=gpt-4o-mini
CORS_ALLOWED_ORIGINS=https://ankitbuilds-sec.github.io,http://localhost:4173
```

Set `window.__API_BASE__` in the frontend to the deployed API origin before `js/script.js` loads. Verify `/api/health`, `/api/chatbot/status`, and a `POST /api/chatbot/message` request without exposing the API key.

## Current limitation

The API is implemented but is not hosted by GitHub Pages. The frontend contact form opens an email draft; it does not submit messages to a backend.
