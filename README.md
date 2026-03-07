# Skill Exchange Platform (MERN Stack)

## Project Overview

The **Skill Exchange Platform** is a full-stack web application developed using the **MERN Stack (MongoDB, Express.js, React.js, Node.js)**.
The platform allows users to **create, view, update, and delete instructor profiles** who offer different skills. It also allows users to **search and filter instructors** based on skills and availability.

This project demonstrates the implementation of **CRUD operations**, **REST APIs**, and **frontend–backend integration** using modern JavaScript frameworks.

---

# Technologies Used

## Frontend

* React.js
* React Router DOM
* Axios
* Tailwind CSS
* DaisyUI
* React Hot Toast

## Backend

* Node.js
* Express.js
* MongoDB
* Mongoose

## Development Tools

* VS Code
* Postman
* Git & GitHub

---

# Features

### Instructor Management

* Add a new instructor
* Edit instructor details
* Delete instructor profile
* View instructor cards on homepage

### Search and Filtering

* Search instructors by **name**
* Search instructors by **skill**
* Filter instructors by **availability**

  * Weekdays
  * Weekends

### User Interface

* Responsive design using Tailwind CSS
* Forest theme using DaisyUI
* Interactive cards with hover effects

### Notifications

* Toast notifications for:

  * Instructor creation
  * Instructor update
  * Instructor deletion

---

# Project Structure

```
Skill-Exchange/
│
├── backend/
│   ├── controllers/
│   │   └── instructorController.js
│   │
│   ├── models/
│   │   └── instructorModel.js
│   │
│   ├── routes/
│   │   └── instructorRoutes.js
│   │
│   ├── config/
│   │   └── db.js
│   │
│   ├── server.js
│   └── package.json
│
├── frontend/
│   ├── src/
│   │
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   └── InstructorCard.jsx
|   |   |    -- IntsructorNotFound.jsx
│   │   │
│   │   ├── pages/
│   │   │   ├── HomePage.jsx
│   │   │   ├── CreatePage.jsx
│   │   │   └── InstructorDetailPage.jsx
│   │   │
│   │   ├── lib/
│   │   │   └── axios.js
│   │   │   --- utils.js
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   │
│   └── package.json
│
└── README.md
```

---

# Database Schema

### Instructor Model

| Field           | Type   | Description            |
| --------------- | ------ | ---------------------- |
| name            | String | Instructor Name        |
| emailId         | String | Email Address          |
| mobileNumber    | String | Contact Number         |
| skillProvided   | String | Skill Offered          |
| availability    | String | Weekdays / Weekends    |
| cost            | Number | Cost per session       |
| experienceYears | Number | Years of experience    |
| description     | String | Instructor description |

---

# Installation and Setup

## Step 1: Clone the Repository

```
git clone https://github.com/your-username/skill-exchange.git
cd skill-exchange
```

---

## Step 2: Install Backend Dependencies

```
cd backend
npm install
```

---

## Step 3: Install Frontend Dependencies

```
cd ../frontend
npm install
```

---

# Running the Application

## Start Backend Server

```
cd backend
npm run dev
```

Server will run on:

```
http://localhost:3000
```

---

## Start Frontend Application

```
cd frontend
npm run dev
```

Application will run on:

```
http://localhost:5173
```

---

# API Endpoints

| Method | Endpoint         | Description          |
| ------ | ---------------- | -------------------- |
| GET    | /instructors     | Get all instructors  |
| GET    | /instructors/:id | Get instructor by ID |
| POST   | /instructors     | Create instructor    |
| PUT    | /instructors/:id | Update instructor    |
| DELETE | /instructors/:id | Delete instructor    |

---

# Screenshots

### Homepage

Displays instructor cards sorted by experience.

### Create Instructor Page

Form to add a new instructor.

### Edit Instructor Page

Allows updating or deleting instructor details.

---

# Future Enhancements

* Pagination for instructors
* Authentication and user login
* Instructor profile images
* Advanced filtering (cost range, experience)
* Deployment on cloud platforms

---

# Conclusion

The **Skill Exchange Platform** demonstrates the implementation of a **full-stack MERN application** with complete **CRUD functionality**, **RESTful APIs**, and **modern frontend design**.
This project helps in understanding how frontend and backend communicate and how databases are integrated into web applications.

---

# Author

**Name:** Pratham Patole
**Project:** Skill Exchange MERN Stack Application
