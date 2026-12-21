# FeedbackHub
Small businesses struggle to collect and organise customer feedback. Customers submit a rating and comment on a public page; the owner reviews them on a protected dashboard.

**Stack:** React, Vite, React Router, Tailwind, Axios; Node, Express, MongoDB, Mongoose, JWT, bcryptjs; Jest, Supertest.
**Structure:** `client/src` (pages, components, context, services); `server/src` (routes → controllers → models, middleware, config).
**Models:** User(name, email, password hash, role); Feedback(customerName, rating, comment, status); both timestamped.

## Run locally
Needs Node 20+ and MongoDB (local or Atlas).

    cd server
    npm install
    cp .env.example .env    # fill in values
    npm run seed            # creates the owner from ADMIN_EMAIL / ADMIN_PASSWORD
    npm run dev

    # second terminal
    cd client
    npm install
    cp .env.example .env
    npm run dev             # http://localhost:5173 (owner: /login)

On Windows PowerShell, `cp` also works.

**Atlas:** create a free cluster and database user, allow your IP, and put the connection string (with `/feedbackhub`) in `MONGODB_URI`.

**Tests:** `cd server && npm test`. Uses local `feedbackhub_test` and drops it afterwards. For another server set `MONGODB_TEST_URI` in your shell (name must end in `_test`).

## API (prefix /api)
| Method and path | Access |
|---|---|
| POST /auth/login | Public |
| GET /auth/me | Owner |
| POST /feedback | Public |
| GET /feedback, GET /feedback/:id | Owner |
| PATCH /feedback/:id/status | Owner |
| DELETE /feedback/:id | Owner |
| GET /dashboard/stats | Owner |

Responses: `{ success, data }` or `{ success: false, message, errors }`.

## Deploy
- Render: root `server`, build `npm install`, start `npm start`; set `MONGODB_URI`, `JWT_SECRET`, `CLIENT_URL` (the Vercel origin, no trailing slash). Run the seed once from your machine against Atlas.
- Vercel: root `client`; set `VITE_API_URL` to `https://<your-api>/api`.

## Screenshots / demo
Add your own captures of the form, login and dashboard.

## Known limitations
No pagination, no rate limiting or spam protection on the public form, one owner, token kept in localStorage, no frontend tests.

## Future improvements
Pagination, rate limiting, frontend tests.

## Code0 experience
See CODE0_ACTIVITY_LOG.md.

## Author
GitHub: _add_ · LinkedIn: _add_
