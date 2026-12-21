# FeedbackHub – Smart Customer Feedback Management System

<p align="center">
  <img src="https://img.shields.io/badge/React-Frontend-blue?logo=react" alt="React"/>
  <img src="https://img.shields.io/badge/Node.js-Backend-green?logo=node.js" alt="Node.js"/>
  <img src="https://img.shields.io/badge/Express.js-API-black?logo=express" alt="Express"/>
  <img src="https://img.shields.io/badge/MongoDB-Database-brightgreen?logo=mongodb" alt="MongoDB"/>
 
</p>

<p align="center">
  <b>Collect feedback. Understand customers. Improve experiences.</b>
</p>

---

## Overview

Customer feedback is one of the most valuable resources for any business. Whether it is a restaurant, café, salon, hotel, gym, or local service provider, understanding customer experiences helps businesses improve their services, identify problems, and build better customer relationships.

However, many small businesses still struggle to collect, organise, and analyse customer feedback efficiently. Traditional feedback collection methods can be inconvenient, time-consuming, and difficult to manage.

**FeedbackHub** is a MERN stack-based customer feedback management application designed to simplify this process.

It provides customers with an easy way to share their experience through a public feedback form, while business owners can manage and review customer submissions through a secure dashboard.

The long-term vision is to make feedback collection even faster through QR codes. Customers will be able to scan a QR code at a business location, instantly open the feedback page, and share their experience without installing an application or following complicated steps.

## Application Preview

<!-- Add your actual application screenshots in the assets/screenshots folder -->

<p align="center">
  <img src="assets/screenshots/feedback-form.png" alt="FeedbackHub Customer Feedback Form" width="85%"/>
  <br/>
</p>

<p align="center">
  <img src="assets/screenshots/owner-login.png" alt="FeedbackHub Owner Login" width="85%"/>
  <br/>
</p>

<p align="center">
  <img src="assets/screenshots/dashboard.png" alt="FeedbackHub Owner Dashboard" width="85%"/>
  <br/>
</p>

## Key Features

### Customer Feedback Collection
- Public feedback submission page.
- Simple and user-friendly interface.
- Customer name, 1–5 star rating, and written comments.
- Input validation for feedback submissions.
- Persistent storage using MongoDB.

### Owner Dashboard
- Secure owner authentication using JWT.
- Protected dashboard for authorised access.
- View all submitted customer feedback.
- Monitor total feedback submissions.
- View average customer ratings.
- Track pending and reviewed feedback.
- Update feedback status.
- Delete feedback when required.

### Backend and Security
- RESTful API architecture.
- Password hashing using bcryptjs.
- JWT-based authentication.
- Protected API endpoints.
- Request validation and error handling.
- MongoDB integration using Mongoose.

## How It Works

```text
Customer visits feedback page
          |
          v
Enters name, rating and comment
          |
          v
Feedback validation
          |
          v
Feedback stored in MongoDB
          |
          v
Owner logs into dashboard
          |
          v
Reviews feedback and statistics
          |
          v
Manages customer responses
```

## Technology Stack

| Category | Technologies |
|---|---|
| Frontend | React.js, Vite |
| Styling | Tailwind CSS |
| Routing | React Router |
| API Communication | Axios |
| Backend | Node.js, Express.js |
| Database | MongoDB |
| ODM | Mongoose |
| Authentication | JWT |
| Password Hashing | bcryptjs |
| Testing | Jest, Supertest |
| Version Control | Git, GitHub |

## Project Structure

```text
FeedbackHub/
│
├── client/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   ├── services/
│   │   └── main.jsx
│   ├── package.json
│   └── vite.config.js
│
├── server/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── app.js
│   │   ├── server.js
│   │   └── seed.js
│   ├── tests/
│   └── package.json
│
├── CODE0_ACTIVITY_LOG.md
├── README.md
└── .gitignore
```

### Backend Architecture

```text
          React Frontend
                |
                v
          Axios API Calls
                |
                v
          Express Routes
                |
                v
     Authentication Middleware
                |
                v
           Controllers
                |
                v
         Mongoose Models
                |
                v
            MongoDB
```

## Database Models

**User Model**
- name
- email
- password (hashed)
- role
- timestamps

**Feedback Model**
- customerName
- rating
- comment
- status
- timestamps

## Getting Started

### Prerequisites

- Node.js 20 or later
- npm
- MongoDB Atlas account or local MongoDB
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/harshal511/FeedbackHub.git
cd FeedbackHub
```

### 2. Backend Setup

```bash
cd server
npm install
```

Create a `.env` file inside the server directory using `.env.example` as a reference.

Configure the following environment variables:

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_secure_random_secret
CLIENT_URL=http://localhost:5173
ADMIN_EMAIL=your_owner_email
ADMIN_PASSWORD=your_secure_password
```

### 3. Create the Owner Account

```bash
npm run seed
```

This creates or updates the owner account using the configured admin credentials.

### 4. Start the Backend

```bash
npm run dev
```

Backend runs at `http://localhost:5000`.

### 5. Frontend Setup

Open another terminal:

```bash
cd client
npm install
npm run dev
```

Frontend runs at `http://localhost:5173`.

Open the URL in your browser to access the application.

The owner login page is available at `/login`.

## MongoDB Atlas Setup

1. Create a free MongoDB Atlas cluster.
2. Create a database user.
3. Configure network access for your IP address.
4. Copy the MongoDB connection string.
5. Include the database name `feedbackhub` in the connection string.
6. Add it to `MONGODB_URI` in `server/.env`.

## API Documentation

Base URL: `http://localhost:5000/api`

| Method | Endpoint | Access |
|---|---|---|
| POST | `/auth/login` | Public |
| GET | `/auth/me` | Owner |
| POST | `/feedback` | Public |
| GET | `/feedback` | Owner |
| GET | `/feedback/:id` | Owner |
| PATCH | `/feedback/:id/status` | Owner |
| DELETE | `/feedback/:id` | Owner |
| GET | `/dashboard/stats` | Owner |

### Response Format

Successful response:

```json
{
  "success": true,
  "data": {}
}
```

Error response:

```json
{
  "success": false,
  "message": "Error description",
  "errors": []
}
```

## Testing

Backend testing is implemented using Jest and Supertest.

Run tests:

```bash
cd server
npm test
```

The test suite uses a separate `feedbackhub_test` database and drops it after testing.

For another test database server, configure `MONGODB_TEST_URI`. Its database name must end in `_test`.

## Deployment

The project is prepared for deployment using Render and Vercel.

**Backend – Render**
- Root directory: `server`
- Build command: `npm install`
- Start command: `npm start`
- Configure `MONGODB_URI`, `JWT_SECRET`, and `CLIENT_URL`.
- Run the seed command once against the production database.

**Frontend – Vercel**
- Root directory: `client`
- Configure `VITE_API_URL` with your deployed backend API URL ending in `/api`.

## Future Roadmap

FeedbackHub is planned to evolve into a more complete customer feedback and business insights platform.

### QR-Based Feedback Collection
- Generate unique QR codes for businesses.
- Allow customers to scan and open feedback pages instantly.
- Make feedback submission faster and more convenient.
- Reduce the effort required to collect customer opinions.

### AI-Powered Feedback Analysis
- Integrate AI to analyse customer comments.
- Identify positive, negative, and neutral feedback.
- Detect recurring customer complaints and service-related issues.
- Generate summaries of customer opinions.
- Provide actionable suggestions to help businesses improve their services.

### Advanced Analytics
- Rating trends and historical reports.
- Customer satisfaction insights.
- Feedback categorisation.
- Visual analytics dashboard.

### Multi-Business Support
- Multiple business accounts.
- Individual owner dashboards.
- Business-specific feedback links and QR codes.
- Separate feedback management for each business.

### Additional Improvements
- Pagination and advanced filtering.
- Rate limiting and spam protection.
- Automated feedback reports.
- Improved token management.
- Frontend automated testing.

## Current Scope and Limitations

The current implementation focuses on the core feedback management workflow, including public submissions, owner authentication, feedback management, and dashboard statistics.

QR-based collection, AI-powered analysis, advanced analytics, and multi-business functionality are planned enhancements and are not yet implemented.

## Code0 Development Experience

The project development workflow includes the use of Code0 for code understanding, review, debugging, and development assistance.

Details of actual activities, prompts, verification, and outcomes are documented in:

`CODE0_ACTIVITY_LOG.md`

## Author

**Harshal Rasoda**

- GitHub: [harshal511](https://github.com/harshal511)
- LinkedIn: [Harshal Rasoda](https://www.linkedin.com/in/harshal-rasoda-8ba7552a9/)

---

<p align="center">
  <b>FeedbackHub – Making customer feedback easier for businesses and customers.</b>
</p>
