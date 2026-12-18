# HireTrack – Job Application & Interview Tracker

HireTrack is a MERN stack web application designed to help job seekers organize and manage their job applications and interview schedules in one place.

## Features

### Dashboard
- View total applications, interviews, assessments, and selections.
- Track recent application activity.

### Application Management
- Add new job applications.
- Edit application details.
- Delete applications.
- Track company, role, location, job type, application status, and job link.
- Search and filter applications.

### Interview Management
- Schedule interviews for saved applications.
- Record interview date, time, round, mode, interviewer, and meeting link.
- Update interview status.
- Edit and delete interview records.

### Validation and Error Handling
- Required-field validation.
- Invalid data handling.
- Loading and error messages.

## Technology Stack

**Frontend**
- React.js
- Vite
- CSS

**Backend**
- Node.js
- Express.js
- MongoDB
- Mongoose

**Testing**
- Jest
- Supertest

## Project Structure

```text
HireTrack/
├── backend/
│   ├── config/
│   ├── models/
│   ├── routes/
│   ├── app.test.js
│   ├── interview.test.js
│   ├── server.js
│   └── package.json
├── frontend/
│   ├── src/
│   └── package.json
└── README.md
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/PALLEBOINASAHITHIYADAV/-HireTrack.git
cd HireTrack
```

### 2. Backend setup

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder:

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
```

Start the backend:

```bash
npm run dev
```

### 3. Frontend setup

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the local URL displayed by Vite.

## Running Tests

From the backend folder:

```bash
npm test
```

The current test suite includes 14 passing tests across application and interview APIs.

## Author

**Palleboina Sahithi Yadav**

GitHub: https://github.com/PALLEBOINASAHITHIYADAV

LinkedIn: https://linkedin.com/in/sahithi-palleboina
