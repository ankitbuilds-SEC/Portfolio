# Ankit Kumar — Developer Portfolio

A responsive personal portfolio for Ankit Kumar, a B.Tech AI & Data Science student pursuing entry-level Data Analyst, MIS Analyst, Reporting Analyst, and Business Intelligence roles alongside Python full-stack and Generative AI work.

## Architecture

- Static HTML, CSS, and vanilla JavaScript frontend.
- Lightweight Node.js API in `backend/server.js`; its chatbot endpoints remain available but are not connected to the website.
- GitHub Pages hosts the frontend; the Node API requires a separate host.
- No React build step or database-backed contact service is required by the frontend.

## Features

- Responsive navigation, focus states, reduced-motion support, scroll progress, and back-to-top control.
- Light and dark themes with saved preference and system-theme support.
- Responsive transparent folded-arms portrait, animated gradient hero, and verified education details.
- Skills grouped by programming, analytics, visualization, full-stack development, Generative AI, and developer tools, including verified Excel dashboard skills.
- Featured Olist E-Commerce Customer Analysis project with KPI metrics, business insights, a documented case study, workbook/repository links, and a responsive full-screen dashboard preview with zoom.
- Project cards distinguish the documented Olist and Shop Mind AI repositories from project titles that still need public details.
- LeetCode profile link, solved-problem and streak stats, and a daily refreshed activity calendar.
- Contact-form validation with clear feedback that opens a prefilled email draft.
- Search and social-preview metadata with a dedicated Open Graph image.
- The Google Data Analytics certificate links to its Coursera verification page; verification links for the Forage simulations are not available in the current portfolio materials.
- No resume PDF is included yet; resume requests use the published contact email.

## Local development

Run the API from the project root:

```powershell
$env:OPENAI_API_KEY="your-valid-openai-key"
npm start
```

Serve the static frontend from another terminal and open `index.html`. On localhost the frontend uses `http://localhost:3000` for API calls.

The backend assistant API remains optional. Without `OPENAI_API_KEY`, its endpoints respond from approved portfolio data and report `provider: offline`.

The Olist dashboard screenshot is included at `assets/images/olist-customer-analysis-dashboard.png`. Its compressed Excel workbook and source repository are linked from the featured project card. Customer record frequency is presented only as a proxy for repeat-purchase behaviour; actual customer retention, successful orders, revenue, and profitability have not been verified.

Screenshots, public source links, and verified technology details for Blinkit Data Analysis, Sales Analysis Dashboard, and Google Search Analysis are not included in the current repository. The portfolio labels these as outstanding rather than inventing project claims. The public `smartcart-ai` repository is linked from the AI recommendation project card.

The resume PDF is not included. Until the verified PDF is added as `assets/resume/Ankit_Kumar_Resume.pdf`, the portfolio routes resume requests through the contact form.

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

To publish these changes, push them to the `main` branch. The `Deploy to GitHub Pages` workflow uploads the static site; it can also be started manually from the repository’s Actions tab.

The Pages workflow refreshes `data/leetcode.json` daily from the public LeetCode profile (00:17 UTC). The portfolio validates the snapshot username and values, and retains the saved statistics with a profile link if activity cannot be refreshed.

The backend assistant API is not used by the current frontend. If you deploy it separately for another client, configure `OPENAI_API_KEY`, `OPENAI_MODEL`, and `CORS_ALLOWED_ORIGINS` on the Node host.
