# HabitLoop - Habit Tracker

HabitLoop is a full-stack MERN habit tracking application that helps users build positive habits by tracking daily completions, maintaining streaks, and visualising consistency over time with a simple calendar.

The application also includes an AI-powered Habit Coach that provides personalised motivational advice based on the user's habits and current streaks.

---

## Live Application

### Frontend

https://imaginative-florentine-08ddda.netlify.app

### Backend API

https://habit-tracker-api-5iud.onrender.com

---

## Features

### Authentication

- User registration
- User login
- JWT authentication
- Password hashing using bcryptjs
- Protected routes
- User-specific habit data
- Logout functionality
- Username displayed in the navigation bar

### Habit Management

- Create new habits
- Select Daily or Weekly frequency
- Delete habits
- Mark habits as completed
- Prevent duplicate completion for the same day
- Store habits permanently in MongoDB

### Streak Tracking

- Calculate current consecutive-day streaks
- Display current streak for each habit
- Track completion dates
- Seven-day completion calendar
- Timezone-safe date comparison
- Display completion status

### AI Habit Coach

- Personalised motivational coaching
- Sends habit names and current streaks to Gemini
- Celebrates user progress
- Identifies strong streaks
- Provides advice for lower streaks
- Encourages consistency
- Loading state while generating coaching
- Error handling
- Styled motivational coaching card

### Deployment and CI/CD

- Backend deployed on Render
- Frontend deployed on Netlify
- Environment variables configured on Render
- GitHub Actions CI workflow
- Automated frontend build
- Backend dependency installation
- Production deployment

---

# Technology Stack

## Frontend

- React
- Vite
- Tailwind CSS
- Axios
- React Router DOM

## Backend

- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT
- bcryptjs
- CORS
- Axios

## AI

- Gemini API

## Deployment

- Netlify
- Render

## CI/CD

- GitHub Actions
- GitHub

---

# Project Structure

```text
WorkshopSummerClass/
└── frontend/
    │
    ├── .github/
    │   └── workflows/
    │       └── ci.yml
    │
    ├── backend/
    │   ├── config/
    │   │   └── db.js
    │   │
    │   ├── controllers/
    │   │   └── aicontrollers.js
    │   │
    │   ├── middleware/
    │   │   └── auth.js
    │   │
    │   ├── models/
    │   │   ├── Habit.js
    │   │   └── User.js
    │   │
    │   ├── routes/
    │   │   ├── AuthRoutes.js
    │   │   ├── HabitRoutes.js
    │   │   └── AIRoutes.js
    │   │
    │   ├── .env
    │   ├── package.json
    │   └── server.js
    │
    ├── public/
    │
    ├── src/
    │   ├── components/
    │   │   ├── Footer.jsx
    │   │   ├── Form.jsx
    │   │   ├── HabitCard.jsx
    │   │   ├── HabitList.jsx
    │   │   ├── Header.jsx
    │   │   ├── MiniCalendar.jsx
    │   │   └── ProtectedRoute.jsx
    │   │
    │   ├── pages/
    │   │   ├── HabitPage.jsx
    │   │   ├── Login.jsx
    │   │   └── Register.jsx
    │   │
    │   ├── App.jsx
    │   └── main.jsx
    │
    ├── .gitignore
    ├── index.html
    ├── package.json
    ├── package-lock.json
    └── vite.config.js