# Janaranjan M. — Full Stack Developer Portfolio

Full-stack portfolio with React, Tailwind CSS, Express, MongoDB, JWT-protected DSA management, contact API, project filtering, theme switcher and GitHub profile/repository activity.

## Requirements
- Node.js 20+
- MongoDB Atlas or local MongoDB

## Setup
1. Create `server/.env` from `server/.env.example`.
2. Set `MONGODB_URI`, `JWT_SECRET`, `ADMIN_EMAIL`, and `ADMIN_PASSWORD`.
3. From the project root run:
   ```bash
   npm install
   npm install --prefix client
   npm install --prefix server
   npm run dev
   ```
4. Open `http://localhost:5173`.

The DSA admin login uses the email/password in `server/.env`. Do not commit `.env`.
The portfolio content is edited in `client/src/data/portfolio.js`.
Add your resume as `client/public/resume.pdf`.

## Production
- Build frontend: `npm run build`
- Deploy `client/dist` to Netlify.
- Deploy `server` to Render/Railway/Fly.io and configure its environment variables.
- Set `VITE_API_URL` in the frontend hosting environment to the deployed backend URL (no trailing slash).
- Set `CLIENT_ORIGIN` on the backend to the deployed frontend URL.
- Use MongoDB Atlas for the hosted database.

## API
- `GET /api/health`
- `GET /api/dsa` — public DSA stats and recent problems
- `POST /api/auth/login` — admin login
- `POST /api/dsa` — add problem (JWT)
- `PUT /api/dsa/:id` — update problem (JWT)
- `DELETE /api/dsa/:id` — delete problem (JWT)
- `POST /api/contact` — save contact message

GitHub public repositories are loaded from GitHub's public REST API in the browser. Contribution calendar uses the public `github-contributions-api.jogruber.de` endpoint; if that endpoint is unavailable, the rest of the portfolio continues working.
