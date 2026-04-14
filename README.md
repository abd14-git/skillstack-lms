# SkillStack LMS

A full-stack learning management system built with React, Redux Toolkit, Node.js, Express, and MongoDB. This project supports user authentication, course management, enrollment flows, exam modules, role-based dashboards, and profile management.

## Overview

SkillStack LMS is designed as a practical e-learning platform where learners can discover courses, trainers can manage educational content, and admins can oversee users, courses, and exams. The project includes both a Vite-based frontend and an Express/MongoDB backend.

## Features

- User registration and login
- Role-based access for learners, trainers, and admins
- Course listing, filtering, and course detail pages
- Course enrollment flow
- Exam creation and participation modules
- Admin dashboard and user management
- Profile management and update forms
- Contact page and personalized branding

## Tech Stack

### Frontend

- React
- Vite
- Redux Toolkit
- React Router
- Tailwind CSS
- Axios
- Framer Motion

### Backend

- Node.js
- Express.js
- MongoDB with Mongoose
- JWT authentication
- Cloudinary integration

## Project Structure

```text
Learning-Management-System-master/
  front-end/
  back-end/
```

## Local Setup

### 1. Clone the repository

```bash
git clone https://github.com/abd14-git/skillstack-lms.git
cd Learning-Management-System-master
```

### 2. Start the backend

```bash
cd back-end
npm install
npm start
```

### 3. Start the frontend

```bash
cd front-end
npm install
npm run dev
```

### 4. Open the app

Visit the Vite local URL shown in the terminal, usually:

```text
http://localhost:5173
```

## Environment Notes

The frontend uses:

```text
VITE_API_URL=http://localhost:5000
```

The backend requires MongoDB, JWT, and Cloudinary environment variables in `back-end/.env`.

## What I Worked On

- Fixed the local registration flow
- Updated frontend API configuration to work with local development
- Fixed backend registration response to return token and user data
- Updated backend CORS handling for local frontend access
- Rebranded the platform from DevDojo to SkillStack
- Personalized the navbar, footer, About page, and Contact page for Abdul Raheem

## Author

**Abdul Raheem**

- Role: Backend Developer
- Email: abdulraheem.csecv@gmail.com
- LinkedIn: https://www.linkedin.com/in/abdul-raheem-rcb18
