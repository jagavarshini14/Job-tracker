# Job Application Tracker

A full stack **MERN** web application for tracking job applications from wishlist to offer. Users can register, log in securely, manage applications, search and filter their job list, and view dashboard statistics with upcoming follow-up dates.

This project is designed to be beginner-friendly, portfolio-ready, and easy to explain in interviews.

## Features

- User registration, login, logout, and protected dashboard routes
- JWT authentication with bcrypt password hashing
- Create, view, edit, and delete job applications
- Application fields for:
  - Company
  - Job title / role
  - Location
  - Job type
  - Status
  - Application date
  - Deadline / follow-up date
  - Job URL
  - Salary range (optional)
  - Notes
- Application statuses:
  - Wishlist
  - Applied
  - Assessment
  - Interview
  - Offer
  - Rejected
- Dashboard with total applications and counts by status
- Upcoming deadlines and follow-ups
- Search by company, role, location, or notes
- Filter applications by status
- Sort by newest date, oldest date, company name, or follow-up date
- Backend validation and consistent JSON error responses
- CORS configuration for the React frontend
- Responsive UI for desktop, tablet, and mobile

## Tech Stack

### Frontend

- React.js
- Vite
- React Router
- CSS

### Backend

- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Tokens (JWT)
- bcryptjs for password hashing
- dotenv for environment variables
- CORS

## Folder Structure

```text
job-application-tracker-mern/
├── client/
│   ├── public/                 # Optional static assets
│   ├── src/
│   │   ├── components/
│   │   │   ├── JobCard.jsx
│   │   │   ├── JobForm.jsx
│   │   │   ├── Navbar.jsx
│   │   │   └── StatsCards.jsx
│   │   ├── context/
│   │   │   └── AuthContext.jsx
│   │   ├── pages/
│   │   │   ├── AuthPage.jsx
│   │   │   └── DashboardPage.jsx
│   │   ├── api.js
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── styles.css
│   ├── .env.example
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
├── server/
│   ├── src/
│   │   ├── config/
│   │   │   └── db.js
│   │   ├── middleware/
│   │   │   ├── auth.js
│   │   │   └── errorHandler.js
│   │   ├── models/
│   │   │   ├── Job.js
│   │   │   └── User.js
│   │   ├── routes/
│   │   │   ├── authRoutes.js
│   │   │   └── jobRoutes.js
│   │   ├── utils/
│   │   │   └── generateToken.js
│   │   ├── app.js
│   │   └── server.js
│   ├── .env.example
│   └── package.json
├── .gitignore
├── package.json
└── README.md
```

## Prerequisites

Install these before running the project:

- [Node.js](https://nodejs.org/) 18 or newer
- npm, which is included with Node.js
- MongoDB running locally, **or** a free MongoDB Atlas cluster
- Git, if you want to push the project to GitHub

Check your Node.js and npm versions:

```bash
node --version
npm --version
```

## Local Setup

### 1. Open the project folder

```bash
cd job-application-tracker-mern
```

### 2. Install dependencies

From the project root:

```bash
npm install
npm run install-all
```

The first command installs the root development helper. The second installs backend and frontend dependencies.

### 3. Create the backend environment file

Copy the example file:

```bash
cp server/.env.example server/.env
```

On Windows Command Prompt, use:

```bat
copy server\.env.example server\.env
```

Open `server/.env` and update the values:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/job-application-tracker
JWT_SECRET=replace-this-with-a-long-random-secret
JWT_EXPIRES_IN=7d
CLIENT_URL=http://localhost:5173
```

Important:

- `JWT_SECRET` should be a long random value.
- Never commit your real `server/.env` file to GitHub.
- The included `.gitignore` already ignores `.env` files.

### 4. Optional: create the frontend environment file

The frontend uses `http://localhost:5000/api` by default. If your backend uses another port or URL, copy the example:

```bash
cp client/.env.example client/.env
```

Then update `client/.env`:

```env
VITE_API_URL=http://localhost:5000/api
```

### 5. Run frontend and backend together

From the project root:

```bash
npm run dev
```

Open the frontend:

```text
http://localhost:5173
```

The backend API runs at:

```text
http://localhost:5000
```

Health check:

```text
http://localhost:5000/api/health
```

### Run frontend and backend separately

Backend:

```bash
npm run server
```

Frontend, in another terminal:

```bash
npm run client
```

## MongoDB Options

### Option A: Local MongoDB

1. Install and start MongoDB on your computer.
2. Use this connection string in `server/.env`:

```env
MONGO_URI=mongodb://127.0.0.1:27017/job-application-tracker
```

MongoDB creates the database automatically when the application first saves data.

### Option B: MongoDB Atlas

1. Create a free cluster in MongoDB Atlas.
2. Create a database user with a username and password.
3. Add your current IP address to the Atlas network access list.
4. Click **Connect** and copy the Node.js connection string.
5. Replace `<username>`, `<password>`, and the database name in `server/.env`.

Example format only:

```env
MONGO_URI=mongodb+srv://<username>:<password>@<cluster-url>/job-application-tracker?retryWrites=true&w=majority
```

Do not paste your real Atlas password into this README or commit it to GitHub.

## Available Scripts

From the project root:

| Command | Purpose |
| --- | --- |
| `npm run install-all` | Install backend and frontend dependencies |
| `npm run dev` | Run backend and frontend together |
| `npm run server` | Run only the backend in development mode |
| `npm run client` | Run only the React frontend |
| `npm run build` | Build the frontend for production |
| `npm start` | Start the backend without nodemon |

Backend scripts:

```bash
cd server
npm run dev
npm start
```

Frontend scripts:

```bash
cd client
npm run dev
npm run build
npm run preview
```

## API Endpoints

Base URL during local development:

```text
http://localhost:5000/api
```

### Authentication

| Method | Endpoint | Description | Login required |
| --- | --- | --- | --- |
| POST | `/auth/register` | Register a new user | No |
| POST | `/auth/login` | Log in and receive a JWT | No |
| GET | `/auth/me` | Get the current logged-in user | Yes |
| POST | `/auth/logout` | Confirm logout; frontend removes the token | Yes |

Example register request:

```json
{
  "name": "Your Name",
  "email": "you@example.com",
  "password": "your-password"
}
```

Protected requests must include this header:

```text
Authorization: Bearer <your-jwt-token>
```

### Job Applications

| Method | Endpoint | Description | Login required |
| --- | --- | --- | --- |
| GET | `/jobs` | List the current user's applications | Yes |
| GET | `/jobs/stats` | Dashboard totals and upcoming follow-ups | Yes |
| POST | `/jobs` | Create an application | Yes |
| GET | `/jobs/:id` | Get one application | Yes |
| PUT | `/jobs/:id` | Update one application | Yes |
| DELETE | `/jobs/:id` | Delete one application | Yes |

Supported list query parameters:

```text
/jobs?search=react&status=Applied&sort=newest
```

- `search`: company, role, location, or notes
- `status`: `All`, `Wishlist`, `Applied`, `Assessment`, `Interview`, `Offer`, or `Rejected`
- `sort`: `newest`, `oldest`, `company`, or `followUp`

Example create-job request:

```json
{
  "company": "Example Technologies",
  "title": "Frontend Developer",
  "location": "Chennai / Remote",
  "jobType": "Full-time",
  "status": "Applied",
  "applicationDate": "2026-12-22",
  "followUpDate": "2026-12-29",
  "jobUrl": "https://example.com/jobs/frontend-developer",
  "salaryRange": "₹4–6 LPA",
  "notes": "Applied through the company careers page."
}
```

Each user can access only their own job applications. The backend checks the logged-in user's ID on every job query.

## How Authentication Works

1. The user registers or logs in.
2. The backend hashes passwords with bcrypt before storing them.
3. After successful login, the backend returns a JWT.
4. The React app stores the token in `localStorage`.
5. Protected API requests send the token in the `Authorization` header.
6. Express middleware verifies the token before allowing access.
7. Logout removes the token from the browser.

## Screenshots

Add screenshots here after running and customising the project.

Suggested screenshots:

- Login page
- Dashboard statistics
- Add application form
- Application list with search and filters
- Mobile responsive view

Example placeholder:

```markdown
![Dashboard screenshot](docs/dashboard.png)
```

No screenshots are included yet, so the images above should be added only after you capture them from your running application.

## Future Improvements

- Email or in-app reminders for follow-up dates
- Calendar view for interviews and deadlines
- Resume and cover-letter uploads
- Interview notes and preparation checklists
- Charts for application progress over time
- Pagination for very large application lists
- Dark mode
- Password reset by email
- Export applications to CSV
- Deployment of the frontend, backend, and database
- Automated tests for API routes and React components

## Resume Bullet Points

Use these only after you have run, understood, and preferably customised the project:

- Built a full stack Job Application Tracker using MongoDB, Express.js, React.js, and Node.js to manage applications from wishlist to offer.
- Implemented secure user registration and login using JWT authentication and bcrypt password hashing, with protected frontend routes and private user-specific data.
- Developed REST APIs for complete job application CRUD operations, including company, role, location, status, dates, job URL, salary range, and notes.
- Added dashboard statistics by application status, upcoming follow-up tracking, search, status filtering, and sorting by application date or company.
- Designed a responsive React interface with reusable components, form validation, loading states, and user-friendly error handling.
- Configured environment variables, CORS, Mongoose schemas, backend validation, and centralised API error handling for a maintainable project structure.

## Interview Explanation

A simple way to explain the project:

> I built a MERN stack Job Application Tracker. React handles the user interface, Express and Node.js provide REST APIs, and MongoDB stores users and job applications through Mongoose models. I implemented JWT authentication and bcrypt password hashing so each user can access only their own applications. The dashboard shows application counts by status and upcoming follow-ups. Users can search, filter, sort, create, edit, and delete applications.

## Security Notes

- Never commit real `.env` files or database passwords.
- Use a strong, unique `JWT_SECRET`.
- Change the example secret before deploying.
- Restrict MongoDB Atlas network access when possible.
- For a production deployment, use HTTPS and review token-storage and security-header requirements.

## License

This project is provided for learning and portfolio use. Add your preferred license before publishing it as an open-source project.
