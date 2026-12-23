# Ankit Kumar — Developer Portfolio

A responsive personal portfolio for Ankit Kumar, focused on Python full-stack development, Generative AI, and data analytics.

## Architecture

- Static HTML, CSS, and vanilla JavaScript frontend.
- Lightweight Node.js API in `backend/server.js` for the portfolio assistant.
- GitHub Pages hosts the frontend; the Node API requires a separate host.
- No React build step or database-backed contact service is required by the frontend.

## Features

- Responsive navigation, focus states, reduced-motion support, scroll progress, and back-to-top control.
- Light and dark themes with saved preference and system-theme support.
- Existing profile photo and verified education details.
- Skills, Generative AI and analytics focus areas, and category-filtered project showcase.
- Portfolio assistant project with optional server-side OpenAI integration and a profile-grounded offline fallback.
- Contact-form validation that opens a prefilled email draft.
- No resume PDF or certificates are included yet; resume requests use the published contact email.

## Local development

Run the API from the project root:

```powershell
$env:OPENAI_API_KEY="your-valid-openai-key"
npm start
```

Serve the static frontend from another terminal and open `index.html`. On localhost the frontend uses `http://localhost:3000` for API calls.

Without `OPENAI_API_KEY`, the assistant responds from approved portfolio data and reports `provider: offline`; it does not invent projects or experience.

## API routes

- `GET /api/health`
- `GET /api/profile`
- `GET /api/skills`
- `GET /api/education`
- `GET /api/projects`
- `GET /api/chatbot/status`
- `POST /api/chatbot/message`

Configure `CORS_ALLOWED_ORIGINS` when hosting the API separately. Never put `OPENAI_API_KEY` in frontend files or commit a `.env` file.

## Deployment

The frontend deploys automatically to:

https://ankitbuilds-sec.github.io/Portfolio/

To make the chatbot use the real AI service in production, deploy `backend/server.js` to a Node-compatible host, set `OPENAI_API_KEY`, `OPENAI_MODEL`, and `CORS_ALLOWED_ORIGINS`, then define `window.__API_BASE__` before `js/script.js` loads.
