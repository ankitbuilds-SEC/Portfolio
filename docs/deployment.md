# Deployment checklist

## Frontend

1. Push changes to `main`.
2. GitHub Actions runs `.github/workflows/deploy-pages.yml`.
3. Verify the published site at https://ankitbuilds-sec.github.io/Portfolio/.
4. Check navigation, images, LeetCode activity, light/dark themes, and the contact email draft.

## Optional backend API

GitHub Pages cannot execute Node.js. The backend chatbot API remains available in `backend/server.js`, but the portfolio frontend no longer displays or calls it. Deploy the API separately only if another client needs it. Without an OpenAI key it uses its offline fallback.

Set these server environment variables:

```text
OPENAI_API_KEY=<server-only secret>
OPENAI_MODEL=gpt-4o-mini
CORS_ALLOWED_ORIGINS=https://ankitbuilds-sec.github.io,http://localhost:4173
```

Verify `/api/health`, `/api/chatbot/status`, and a `POST /api/chatbot/message` request directly if the API is deployed. Never expose the API key.

## Current limitation

The API is implemented but is not hosted by GitHub Pages. The frontend contact form opens an email draft; it does not submit messages to a backend.
