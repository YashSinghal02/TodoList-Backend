# ⚙️ TodoList – Backend API

A RESTful backend API for a Todo List application built using **Node.js, Express.js, and MongoDB**. This backend handles user authentication, task management, CRUD operations, and database communication with the React.js frontend.

## ✨ Features

- 👤 **User Registration** – Register new users.
- 🔐 **User Login** – Login using user credentials.
- ➕ **Create Tasks** – Add tasks with titles, descriptions, and deadlines.
- 📋 **Get All Tasks** – Retrieve tasks from the database.
- 🔍 **Get Single Task** – Fetch an individual task using its ID.
- ✏️ **Update Tasks** – Modify existing task details.
- 🗑️ **Delete Tasks** – Remove tasks from the database.
- 🗄️ **MongoDB Integration** – Store application data using MongoDB and Mongoose.
- 🌐 **RESTful API** – Handle frontend requests through HTTP methods.
- 🔄 **Frontend Integration** – Connect with the React.js application using API requests.

## 🛠️ Tech Stack

**Backend:**
- Node.js
- Express.js 5
- MongoDB
- Mongoose

**Libraries & Tools:**
- CORS
- dotenv
- Nodemon
- Postman (API Testing)

## 📂 Project Structure

```text
TodoList-Backend/
│
├── Controllers/
│   ├── controller.todolist.js
│   └── controller.user.js
│
├── Database/
│   └── dbconnect.js
│
├── Models/
│   ├── model.todolist.js
│   └── model.user.js
│
├── Routes/
│   ├── Route.js
│   └── user.route.js
│
├── .gitignore
├── package.json
├── package-lock.json
├── server.js
└── README.md
```

## 🔗 API Configuration

The backend uses the following route mounting configuration:

| Route Prefix | Purpose |
|---|---|
| `/api` | Task management routes |
| `/api/user` | User authentication routes |

### 📝 Task Management

The task API supports the following operations:

| Method | Endpoint |
|---|---|
| GET | `/api/todolistget` |
| POST | `/api/todolistpost` |
| GET | `/api/todolistget/:id` |
| PUT | `/api/todolistedit/:dataid` |
| DELETE | `/api/todolistdelete/:dataid` |

### 👤 User Authentication

User authentication routes are mounted under `/api/user`.

The exact signup and login endpoint paths depend on the definitions inside `user.route.js`.

## ⚙️ Server Configuration

The application uses Express.js to create the server and includes:

- **CORS Middleware** – Allows cross-origin requests.
- **express.json()** – Parses incoming JSON request bodies.
- **express.urlencoded()** – Parses URL-encoded request bodies.
- **MongoDB Connection** – Connects the application to the database through the database connection module.
- **Environment Variables** – Loads configuration using dotenv.

The server uses port `3001` by default and supports a custom port through the `PORT` environment variable.

## 🚀 Getting Started

Follow these steps to run the backend locally.

### 1. Clone the Repository

```bash
git clone https://github.com/YashSinghal02/TodoList-Backend.git
```

### 2. Navigate to the Project Directory

```bash
cd TodoList-Backend
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env` file in the root directory.

```env
PORT=3001
DB_URL=your_mongodb_connection_string
```

Use the exact database environment variable name expected by `Database/dbconnect.js`.

### 5. Start the Backend Server

```bash
npm start
```

The server will run on:

```text
http://localhost:3001
```

## 🔄 Frontend Integration

This backend is connected to a separate React.js frontend application.

**Frontend Repository:** [TodoList-Frontend-CRUD](https://github.com/YashSinghal02/TodoList-Frontend-CRUD)

The frontend uses Axios to communicate with the backend API for user authentication and task management.

## 🎯 Project Objective

The main objective of this project is to understand backend development using Node.js and Express.js, implement RESTful APIs, perform CRUD operations, connect MongoDB using Mongoose, manage application routes, and integrate backend services with a React.js frontend.

## 👨‍💻 Author

**Yash Singhal**

Full Stack Developer | MERN Stack

- GitHub: [@YashSinghal02](https://github.com/YashSinghal02)
- LinkedIn: [Yash Singhal](https://linkedin.com/in/yashsinghal01)
- Portfolio: [yashsinghal.co.in](https://portfolio.yashsinghal.co.in/)

---

⭐ If you find this project useful, consider giving it a star!
