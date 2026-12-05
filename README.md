# Assignment 6 - Student REST API (Node.js, Express, MongoDB)

A simple RESTful Web Service built with **Node.js**, **Express.js**, and **MongoDB (Mongoose)** to perform CRUD operations on student records.

## Setup & Run Locally

1. Install dependencies:
   ```bash
   npm install
   ```
2. Create a `.env` file (copy `.env.example`) and set your `MONGO_URI`:
   ```env
   PORT=5000
   MONGO_URI=mongodb://127.0.0.1:27017/studentdb
   ```
3. Start the server:
   ```bash
   npm start
   ```

## Postman Endpoints

- **POST** `/api/students` — Create a student
  ```json
  {
    "name": "Sakshi Walunj",
    "email": "sakshi@example.com",
    "course": "Full Stack Development",
    "age": 21
  }
  ```
- **GET** `/api/students` — Get all students
- **GET** `/api/students/:id` — Get a student by ID
- **PUT** `/api/students/:id` — Update a student by ID
- **DELETE** `/api/students/:id` — Delete a student by ID
