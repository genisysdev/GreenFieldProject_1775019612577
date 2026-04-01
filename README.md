# User Management System (UMS)

This project implements a User Management System using the MERN stack (MongoDB, Express.js, React.js, Node.js).

## Project Structure

-   `backend/`: Contains the Node.js/Express API.
-   `frontend/`: Contains the React.js client application.

## Getting Started

### Backend Setup

1.  Navigate to the `backend` directory:
    ```bash
    cd backend
    ```
2.  Install dependencies:
    ```bash
    npm install
    ```
3.  Create a `.env` file in the `backend` directory with your MongoDB URI and JWT Secret:
    ```
    MONGO_URI=mongodb://localhost:27017/ums_db
    JWT_SECRET=your_jwt_secret_key
    ```
    *Replace `your_jwt_secret_key` with a strong, random string.*

4.  Start the backend server:
    ```bash
    npm start
    ```
    The backend server will run on `http://localhost:5000`.

### Frontend Setup

1.  Navigate to the `frontend` directory:
    ```bash
    cd frontend
    ```
2.  Install dependencies:
    ```bash
    npm install
    ```
3.  Start the React development server:
    ```bash
    npm start
    ```
    The frontend application will run on `http://localhost:3000`.

## Features (Initial)

-   User Registration
-   User Login
-   User Profile Access (protected route)
-   Basic User and Role Models

## Next Steps

-   Implement full CRUD for Users and Roles.
-   Develop Permission management.
-   Integrate Role-Based Access Control (RBAC).
-   Flesh out administrative interfaces.
