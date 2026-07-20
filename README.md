# React + Express API Integration

A simple full-stack application demonstrating communication between a React frontend and an Express.js backend using Axios. This project uses Vite as the frontend build tool and a proxy configuration to seamlessly connect the frontend to the backend during development.

## 🚀 Features

* React frontend built with Vite
* Express.js backend
* Axios for API requests
* REST API integration
* Vite Proxy Configuration
* Dynamic rendering of API data
* Beginner-friendly project structure

## 🛠️ Tech Stack

### Frontend

* React
* Vite
* Axios
* JavaScript
* CSS

### Backend

* Node.js
* Express.js

## 📂 Project Structure

```
project/
├── backend/
│   ├── index.js
│   ├── package.json
│
└── frontend/
    ├── src/
    ├── vite.config.js
    ├── package.json
```

## ⚙️ Installation

### Clone the repository

```bash
git clone <repository-url>
cd <repository-folder>
```

### Backend Setup

```bash
cd backend
npm install
npm run dev
```

### Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

## 📡 API Endpoint

### Get Jokes

```
GET /api/jokes
```

Example Response:

```json
[
  {
    "id": 1,
    "title": "Atoms",
    "content": "Why don't scientists trust atoms? Because they make up everything!"
  }
]
```

## 🎯 Learning Outcomes

* Building REST APIs with Express.js
* Making HTTP requests using Axios
* Managing React state with Hooks
* Using `useEffect` for data fetching
* Configuring Vite Proxy
* Connecting frontend and backend applications

## 👨‍💻 Author

**Priyansu Baliarsingh**

If you found this project helpful, feel free to ⭐ the repository.
