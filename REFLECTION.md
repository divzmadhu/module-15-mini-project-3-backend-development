# Module 15 -  Middleware Project Development
# Mini Project 3
# TaskMaster API – Backend Development Capstone

A task management REST API built using Node.js, Express, MongoDB, and JWT authentication.

## 1. Project Overview

TaskMaster is a backend API developed to manage users, projects, and tasks. It allows registered users to create and manage their own projects and organize tasks within those projects.

The application uses JWT authentication to protect the project and task endpoints. Each project is associated with the user who created it, and tasks are associated with their parent project.

Ownership checks are implemented to ensure that users can only access, update, or delete their own projects and the tasks belonging to those projects.

This project brings together concepts I have been learning throughout the backend development modules, including Express routing, MongoDB relationships, Mongoose models, password hashing, JWT authentication, middleware, and authorization.

## 2. Technologies Used

- **Node.js** – JavaScript runtime used to execute the application.
- **Express.js** – Web framework used to build the REST API.
- **MongoDB** – NoSQL database used to store users, projects, and tasks.
- **Mongoose** – ODM library used to define schemas and interact with MongoDB.
- **bcrypt** – Used to hash passwords and verify user credentials.
- **jsonwebtoken** – Used to generate and verify JWT authentication tokens.
- **dotenv** – Used to load environment variables.
- **Postman** – Used to test API endpoints, authentication, authorization, and HTTP responses.
- **Visual Studio Code** – Used as the development environment.
- **Git and GitHub** – Used for version control and project management.

## 3. Project Features

The application includes the following features:

- User registration with username, email, and password.
- Password hashing using bcrypt before saving user information.
- User login with password verification.
- JWT generation after successful login.
- JWT authentication middleware to protect API routes.
- Project creation and retrieval.
- Project updating and deletion.
- User ownership validation for project operations.
- Task creation within a project.
- Retrieval of tasks belonging to a project.
- Task updating and deletion.
- Parent project ownership validation before allowing task operations.
- Error handling for missing resources, invalid authentication, and unauthorized access.

## 4. Project Folder Structure

```text
taskmaster-api/
│
├── config/
│   └── db.js
│
├── middleware/
│   └── authMiddleware.js
│
├── models/
│   ├── User.js
│   ├── Project.js
│   └── Task.js
│
├── routes/
│   └── api/
│       ├── userRoutes.js
│       ├── projectRoutes.js
│       └── taskRoutes.js
│
├── screenshots/
│   └── ... screenshots captured during implementation and testing
│
├── .env
├── .gitignore
├── index.js
├── package.json
└── package-lock.json
```

### Description of Important Files

- **index.js:** Initializes the Express application, configures JSON middleware, registers the API routes, connects to MongoDB, and starts the server.
- **config/db.js:** Establishes the MongoDB connection using Mongoose.
- **models/User.js:** Defines the User schema, including username, email, and password. It also contains the bcrypt password hashing hook and password verification method.
- **models/Project.js:** Defines the Project schema, including the project name, description, and reference to the user who created it.
- **models/Task.js:** Defines the Task schema, including title, description, status, and reference to its parent project.
- **middleware/authMiddleware.js:** Verifies JWT tokens, extracts the authenticated user's information, and attaches it to `req.user`.
- **routes/api/userRoutes.js:** Contains user registration and login endpoints.
- **routes/api/projectRoutes.js:** Contains protected endpoints for creating, retrieving, updating, and deleting projects.
- **routes/api/taskRoutes.js:** Contains protected endpoints for creating, retrieving, updating, and deleting tasks.
- **.env:** Stores environment variables such as the MongoDB connection string, JWT secret, and server port. This file is excluded from Git.
- **.gitignore:** Prevents sensitive files and unnecessary folders, such as `.env` and `node_modules`, from being committed.
- **package.json:** Contains project dependencies and application scripts.
- **package-lock.json:** Records the installed dependency versions.
- **screenshots/:** Contains screenshots captured during implementation and Postman testing.

## 5. API Endpoints

The application provides user authentication endpoints and protected project and task management endpoints.

All project and task endpoints require a valid JWT Bearer token.

### 5.1 User Authentication

| HTTP Method | Endpoint | Purpose | Authentication Required | Tested Successfully |
|---|---|---|---|---|
| POST | `/api/users/register` | Register a new user | No | Yes |
| POST | `/api/users/login` | Authenticate a user and generate a JWT | No | Yes |

### 5.2 Project Endpoints

| HTTP Method | Endpoint | Purpose | Authentication Required | Tested Successfully |
|---|---|---|---|---|
| POST | `/api/projects` | Create a new project | Yes | Yes |
| GET | `/api/projects` | Retrieve the authenticated user's projects | Yes | Yes |
| GET | `/api/projects/:id` | Retrieve a project by ID | Yes | Yes |
| PUT | `/api/projects/:id` | Update an owned project | Yes | Yes |
| DELETE | `/api/projects/:id` | Delete an owned project | Yes | Yes |

### 5.3 Task Endpoints

| HTTP Method | Endpoint | Purpose | Authentication Required | Tested Successfully |
|---|---|---|---|---|
| POST | `/api/projects/:projectId/tasks` | Create a task within a project | Yes | Yes |
| GET | `/api/projects/:projectId/tasks` | Retrieve tasks belonging to a project | Yes | Yes |
| PUT | `/api/tasks/:taskId` | Update a task belonging to an owned project | Yes | Yes |
| DELETE | `/api/tasks/:taskId` | Delete a task belonging to an owned project | Yes | Yes |

### 5.4 Authentication and Authorization Checks

The following additional scenarios were also tested:

| Test Scenario | Expected Result | Tested Successfully |
|---|---|---|
| Register an existing user again | 400 Bad Request | Yes |
| Login with an incorrect password | 400 Bad Request | Yes |
| Login with a non-existing user | 400 Bad Request | Yes |
| Student B attempts to access Student A's project | 403 Forbidden | Yes |
| Student B attempts to update Student A's project | 403 Forbidden | Yes |
| Student B attempts to delete Student A's project | 403 Forbidden | Yes |
| Student B attempts to retrieve Student A's project tasks | 403 Forbidden | Yes |
| Student B attempts to update Student A's task | 403 Forbidden | Yes |
| Student B attempts to delete Student A's task | 403 Forbidden | Yes |
| Update a task without an authentication token | 401 Unauthorized | Yes |

## 6. API Testing and Screenshots

I tested the API endpoints using Postman to check whether the different operations were working as expected. I used two separate accounts, Student A and Student B, to test user registration, login, project management, task management, and ownership-based authorization.

For the protected routes, I used the JWT token received after logging in. I also tested invalid login attempts, duplicate registration, requests without authentication, and attempts to access or modify another user's projects and tasks.

The screenshots below show the requests and responses from these tests.

### 6.1 Server and MongoDB Connection

**Description:** Started the Express server and checked whether it connected successfully to MongoDB.

**Expected Result:** MongoDB should connect successfully, and the Express server should start on port 3000.

**Actual Result:** MongoDB connected successfully, and the server started on port 3000.

![Server and MongoDB Connection](screenshots/01-server-mongodb-connection.png)

### 6.2 User Registration – Student A

**Description:** Registered Student A using the `/api/users/register` endpoint.

**Expected Result:** The user should be created successfully, and the response should contain the user's details without exposing the password.

**Actual Result:** Student A was registered successfully, and the API returned the new user's details.

![User Registration Student A](screenshots/02-user-registration-success.png)

### 6.3 User Login – Student A

**Description:** Logged in as Student A using the `/api/users/login` endpoint.

**Expected Result:** The API should verify the credentials and return a JWT token.

**Actual Result:** Student A logged in successfully and received a JWT token.

![User Login Student A](screenshots/03-user-login-jwt.png)

### 6.4 Duplicate User Registration

**Description:** Attempted to register an account using an email address or username that was already registered.

**Expected Result:** The API should reject the duplicate registration request.

**Actual Result:** The API returned a `400 Bad Request` response indicating that the user already exists.

![Duplicate User Registration](screenshots/04-duplicate-user-registration.png)

### 6.5 Login with Incorrect Password

**Description:** Attempted to log in using Student A's email address with an incorrect password.

**Expected Result:** The API should reject the login attempt and return a generic authentication error.

**Actual Result:** The API returned a `400 Bad Request` response with an incorrect email or password message.

![Login with Incorrect Password](screenshots/05-login-incorrect-password.png)

### 6.6 Login with Nonexistent User

**Description:** Attempted to log in using an email address that was not registered.

**Expected Result:** The API should reject the login attempt without revealing whether the email address exists.

**Actual Result:** The API returned a `400 Bad Request` response with the same generic incorrect email or password message.

![Login with Nonexistent User](screenshots/06-login-nonexistent-user.png)

### 6.7 User Registration – Student B

**Description:** Registered a second account, Student B, to test whether different users could manage their own projects and tasks.

**Expected Result:** Student B should be registered successfully with a separate user account.

**Actual Result:** Student B was registered successfully.

![User Registration Student B](screenshots/07-user-registration-student-b.png)

### 6.8 User Login – Student B

**Description:** Logged in as Student B to obtain a separate JWT token.

**Expected Result:** The API should authenticate Student B and return a JWT token associated with that account.

**Actual Result:** Student B logged in successfully and received a JWT token.

![User Login Student B](screenshots/08-user-login-student-b.png)

### 6.9 Create Project – Student A

**Description:** Created a project while logged in as Student A.

**Expected Result:** The project should be created successfully and associated with Student A's user ID.

**Actual Result:** Student A successfully created a project.

![Create Project Student A](screenshots/09-create-project-student-a.png)

### 6.10 Create Project – Student B

**Description:** Created a separate project while logged in as Student B.

**Expected Result:** The project should be created successfully and associated with Student B's user ID.

**Actual Result:** Student B successfully created a project.

![Create Project Student B](screenshots/10-create-project-student-b.png)

### 6.11 Get Projects – Student A

**Description:** Retrieved the projects while logged in as Student A.

**Expected Result:** The API should return only the projects belonging to Student A.

**Actual Result:** The API returned Student A's projects.

![Get Projects Student A](screenshots/11-get-projects-student-a.png)

### 6.12 Get Projects – Student B

**Description:** Retrieved the projects while logged in as Student B.

**Expected Result:** The API should return only the projects belonging to Student B.

**Actual Result:** The API returned Student B's projects.

![Get Projects Student B](screenshots/12-get-projects-student-b.png)

### 6.13 Get Project by ID – Student A

**Description:** Retrieved one of Student A's projects using its project ID.

**Expected Result:** The API should return the requested project if it belongs to the authenticated user.

**Actual Result:** Student A successfully retrieved the project.

![Get Project by ID Student A](screenshots/13-get-project-by-id-student-a.png)

### 6.14 Unauthorized Project Access – Student B

**Description:** Attempted to access Student A's project using Student B's authentication token.

**Expected Result:** The API should reject the request because Student B does not own the project.

**Actual Result:** The API returned a `403 Forbidden` response.

![Unauthorized Project Access Student B](screenshots/14-unauthorized-project-access-student-b.png)

### 6.15 Update Project – Student A

**Description:** Updated one of Student A's own projects.

**Expected Result:** The API should update the project successfully when the authenticated user is its owner.

**Actual Result:** Student A successfully updated the project.

![Update Project Student A](screenshots/15-update-project-student-a.png)

### 6.16 Unauthorized Project Update – Student B

**Description:** Attempted to update Student A's project using Student B's authentication token.

**Expected Result:** The API should prevent Student B from updating another user's project.

**Actual Result:** The API rejected the request with a `403 Forbidden` response.

![Unauthorized Project Update Student B](screenshots/16-unauthorized-project-update-student-b.png)

### 6.17 Delete Project – Student A

**Description:** Deleted one of Student A's own projects.

**Expected Result:** The API should delete the project successfully when the authenticated user is its owner.

**Actual Result:** Student A successfully deleted the project.

![Delete Project Student A](screenshots/17-delete-project-student-a.png)

### 6.18 Create Test Project for Unauthorized Delete

**Description:** Created another project as Student A to use for testing unauthorized deletion by Student B.

**Expected Result:** The project should be created successfully so that its ID can be used in the authorization test.

**Actual Result:** Student A successfully created the test project.

![Create Test Project Student A](screenshots/18-create-delete-test-project-student-a.png)

### 6.19 Unauthorized Project Delete – Student B

**Description:** Attempted to delete Student A's test project using Student B's authentication token.

**Expected Result:** The API should prevent Student B from deleting another user's project.

**Actual Result:** The API rejected the request with a `403 Forbidden` response.

![Unauthorized Project Delete Student B](screenshots/19-unauthorized-project-delete-student-b.png)

### 6.20 Create Task – Student A

**Description:** Created a task under one of Student A's projects.

**Expected Result:** The task should be created successfully and associated with the selected project.

**Actual Result:** Student A successfully created the task.

![Create Task Student A](screenshots/20-create-task-student-a.png)

### 6.21 Get Project Tasks – Student A

**Description:** Retrieved the tasks belonging to one of Student A's projects.

**Expected Result:** The API should return the tasks associated with the selected project after verifying project ownership.

**Actual Result:** Student A successfully retrieved the project's tasks.

![Get Project Tasks Student A](screenshots/21-get-project-tasks-student-a.png)

### 6.22 Unauthorized Get Tasks – Student B

**Description:** Attempted to retrieve the tasks belonging to Student A's project using Student B's authentication token.

**Expected Result:** The API should reject the request because Student B does not own the parent project.

**Actual Result:** The API returned a `403 Forbidden` response.

![Unauthorized Get Tasks Student B](screenshots/22-unauthorized-get-tasks-student-b.png)

### 6.23 Update Task – Student A

**Description:** Updated one of the tasks belonging to Student A's project.

**Expected Result:** The API should update the task successfully after verifying that Student A owns the parent project.

**Actual Result:** Student A successfully updated the task.

![Update Task Student A](screenshots/23-update-task-student-a.png)

### 6.24 Unauthorized Task Update – Student B

**Description:** Attempted to update Student A's task using Student B's authentication token.

**Expected Result:** The API should prevent Student B from modifying a task belonging to another user's project.

**Actual Result:** The API rejected the request with a `403 Forbidden` response.

![Unauthorized Task Update Student B](screenshots/24-unauthorized-task-update-student-b.png)

### 6.25 Delete Task – Student A

**Description:** Deleted one of Student A's own tasks.

**Expected Result:** The API should delete the task successfully after verifying ownership of its parent project.

**Actual Result:** Student A successfully deleted the task.

![Delete Task Student A](screenshots/25-delete-task-student-a.png)

### 6.26 Create Test Task for Unauthorized Delete

**Description:** Created another task under Student A's project to test whether Student B could delete it.

**Expected Result:** The task should be created successfully so that its ID can be used in the unauthorized deletion test.

**Actual Result:** Student A successfully created the test task.

![Create Test Task Student A](screenshots/26-create-task-for-delete-test-student-a.png)

### 6.27 Unauthorized Task Delete – Student B

**Description:** Attempted to delete Student A's test task using Student B's authentication token.

**Expected Result:** The API should prevent Student B from deleting a task belonging to another user's project.

**Actual Result:** The API rejected the request with a `403 Forbidden` response.

![Unauthorized Task Delete Student B](screenshots/27-unauthorized-task-delete-student-b.png)

### 6.28 Unauthenticated Task Update

**Description:** Attempted to update a task without providing an authentication token.

**Expected Result:** The API should reject the request because authentication is required to access protected task routes.

**Actual Result:** The API returned a `401 Unauthorized` response because no authentication token was provided.

![Unauthenticated Task Update](screenshots/28-unauthenticated-task-update.png)

### 6.29 API Testing Summary

The Postman tests covered user authentication, project management, task management, and ownership validation.

The tests confirmed that users could perform operations on their own data while requests involving another user's projects or tasks were rejected.

The testing also confirmed that protected routes required a valid JWT token and that requests without authentication were rejected.

## 7. HTTP Status Codes and Their Meanings

| Status Code | Meaning | Usage in This Project |
|---|---|---|
| 200 OK | Request successful | Retrieving, updating, and deleting resources successfully. |
| 201 Created | Resource created successfully | Registering users and creating projects and tasks. |
| 400 Bad Request | Request could not be processed | Duplicate registration and unsuccessful login attempts. |
| 401 Unauthorized | Authentication is missing or invalid | Requests to protected routes without a valid JWT. |
| 403 Forbidden | Authenticated user does not have permission | Attempts to access or modify another user's projects or tasks. |
| 404 Not Found | Requested resource does not exist | Requests involving projects or tasks that cannot be found. |
| 500 Internal Server Error | Unexpected server error | Handling unexpected application errors. |

One important distinction I learned during testing is that authentication and authorization are not the same.

Authentication checks whether a user is logged in with a valid token. Authorization checks whether that authenticated user has permission to access a particular resource.

## 8. Running the Application

### Prerequisites

- Node.js
- MongoDB connection
- Postman

### Installation

Clone the repository and navigate into the project folder.

```bash
npm install
```

Create a `.env` file in the project root and configure the following variables:

```env
MONGO_URI=your_mongodb_connection_string
PORT=your_preferred_port
JWT_SECRET=your_secret_key
```

Start the development server:

```bash
npm run dev
```

The application should connect to MongoDB and start on the configured port.

**Note:** The `.env` file contains sensitive configuration values and should never be committed to GitHub.

## 9. Future Improvements

Some features that could be added in the future include:

1. **Input Validation:** Add more detailed validation for user, project, and task inputs.
2. **Pagination:** Add pagination when retrieving large numbers of projects or tasks.
3. **Search and Filtering:** Allow users to search and filter projects and tasks.
4. **Refresh Tokens:** Introduce refresh tokens to improve session management.
5. **Automated Testing:** Add automated tests for authentication, authorization, and CRUD operations.

These improvements could make the TaskMaster API more complete and easier to maintain.