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

The API endpoints were tested using Postman with two separate users, Student A and Student B.

Both users were registered and logged in independently. Each user received a JWT token, which was used when testing the protected project and task endpoints.

The tests covered successful operations, invalid login attempts, missing authentication, and attempts to access another user's data.

### 6.1 Server and MongoDB Connection

The application was started after configuring the MongoDB connection and Express server.

**Expected Result:** The database should connect successfully and the server should start on the configured port.

**Actual Result:** MongoDB connected successfully, and the server started on port 3000.

![Server and MongoDB Connection](screenshots/01-server-mongodb-connection.png)

### 6.2 Successful Registration of Student A

Student A was registered using `POST /api/users/register`.

**Expected Result:** `201 Created`

**Actual Result:** Student A was successfully registered.

![User Registration](screenshots/02-user-registration-success.png)

### 6.3 Successful Login of Student A

Student A logged in using `POST /api/users/login`.

**Expected Result:** `200 OK` with a JWT token.

**Actual Result:** Login was successful, and a JWT token was generated.

![User Login](screenshots/03-user-login-jwt.png)

### 6.4 Duplicate User Registration

An attempt was made to register an existing user again.

**Expected Result:** `400 Bad Request`

**Actual Result:** The application rejected the duplicate registration.

![Duplicate Registration](screenshots/04-duplicate-user-registration.png)

### 6.5 Login with Incorrect Password

An incorrect password was used while attempting to log in.

**Expected Result:** `400 Bad Request`

**Actual Result:** The application rejected the login attempt and returned a generic authentication error.

![Incorrect Password](screenshots/05-login-incorrect-password.png)

### 6.6 Login with a Non-Existing User

A login attempt was made using an email address that had not been registered.

**Expected Result:** `400 Bad Request`

**Actual Result:** The application rejected the login attempt.

![Non-Existing User Login](screenshots/06-login-nonexistent-user.png)

### 6.7 Successful Registration of Student B

Student B was registered using a different username and email address.

**Expected Result:** `201 Created`

**Actual Result:** Student B was successfully registered.

![Student B Registration](screenshots/07-user-registration-student-b.png)

### 6.8 Successful Login of Student B

Student B logged in independently using their registered credentials.

**Expected Result:** `200 OK` with a separate JWT token.

**Actual Result:** Student B successfully logged in and received a JWT token.

![Student B Login](screenshots/08-user-login-student-b.png)

### 6.9 Create a Project as Student A

Student A created a project using `POST /api/projects`.

**Expected Result:** `201 Created`

**Actual Result:** The project was successfully created and associated with Student A.

![Create Project Student A](screenshots/09-create-project-student-a.png)

### 6.10 Create a Project as Student B

Student B created a separate project using their own JWT token.

**Expected Result:** `201 Created`

**Actual Result:** Student B's project was successfully created.

![Create Project Student B](screenshots/10-create-project-student-b.png)

### 6.11 Retrieve Projects as Student A

Student A sent a `GET /api/projects` request.

**Expected Result:** `200 OK`, returning only Student A's projects.

**Actual Result:** Student A successfully retrieved their own projects.

![Get Projects Student A](screenshots/11-get-projects-student-a.png)

### 6.12 Retrieve Projects as Student B

Student B sent a `GET /api/projects` request using their own token.

**Expected Result:** `200 OK`, returning only Student B's projects.

**Actual Result:** Student B successfully retrieved their own projects.

![Get Projects Student B](screenshots/12-get-projects-student-b.png)

### 6.13 Retrieve a Project by ID

Student A retrieved one of their projects using `GET /api/projects/:id`.

**Expected Result:** `200 OK`

**Actual Result:** The requested project was successfully retrieved.

![Get Project by ID](screenshots/13-get-project-by-id-student-a.png)

### 6.14 Attempt to Access Another User's Project

Student B attempted to access a project belonging to Student A.

**Expected Result:** `403 Forbidden`

**Actual Result:** The application rejected the request because Student B did not own the project.

![Unauthorized Project Access](screenshots/14-unauthorized-project-access-student-b.png)

### 6.15 Update a Project as Student A

Student A updated their own project using `PUT /api/projects/:id`.

**Expected Result:** `200 OK`

**Actual Result:** The project was successfully updated.

![Update Project](screenshots/15-update-project-student-a.png)

### 6.16 Attempt to Update Another User's Project

Student B attempted to update Student A's project.

**Expected Result:** `403 Forbidden`

**Actual Result:** The application rejected the update because Student B was not the project owner.

![Unauthorized Project Update](screenshots/16-unauthorized-project-update-student-b.png)

### 6.17 Delete a Project as Student A

Student A deleted their own project using `DELETE /api/projects/:id`.

**Expected Result:** `200 OK`

**Actual Result:** Student A successfully deleted their project.

![Delete Project](screenshots/17-delete-project-student-a.png)

### 6.18 Create a Test Project for Deletion Authorization

Student A created another project to test whether another user could delete it.

**Expected Result:** `201 Created`

**Actual Result:** The test project was successfully created.

![Create Test Project](screenshots/18-create-delete-test-project-student-a.png)

### 6.19 Attempt to Delete Another User's Project

Student B attempted to delete the test project belonging to Student A.

**Expected Result:** `403 Forbidden`

**Actual Result:** The application rejected the deletion request because Student B did not own the project.

![Unauthorized Project Delete](screenshots/19-unauthorized-project-delete-student-b.png)

### 6.20 Create a Task as Student A

Student A created a task within their project using `POST /api/projects/:projectId/tasks`.

**Expected Result:** `201 Created`

**Actual Result:** The task was successfully created and associated with its parent project.

![Create Task](screenshots/20-create-task-student-a.png)

### 6.21 Retrieve Project Tasks as Student A

Student A retrieved the tasks belonging to their project using `GET /api/projects/:projectId/tasks`.

**Expected Result:** `200 OK`

**Actual Result:** Student A successfully retrieved their project tasks.

![Get Project Tasks](screenshots/21-get-project-tasks-student-a.png)

### 6.22 Attempt to Retrieve Another User's Project Tasks

Student B attempted to retrieve tasks belonging to Student A's project.

**Expected Result:** `403 Forbidden`

**Actual Result:** The application rejected the request because Student B did not own the parent project.

![Unauthorized Get Tasks](screenshots/22-unauthorized-get-tasks-student-b.png)

### 6.23 Update a Task as Student A

Student A updated their own task using `PUT /api/tasks/:taskId`.

**Expected Result:** `200 OK`

**Actual Result:** The task was successfully updated.

![Update Task](screenshots/23-update-task-student-a.png)

### 6.24 Attempt to Update Another User's Task

Student B attempted to update a task belonging to Student A.

**Expected Result:** `403 Forbidden`

**Actual Result:** The application rejected the update because Student B did not own the parent project.

![Unauthorized Task Update](screenshots/24-unauthorized-task-update-student-b.png)

### 6.25 Delete a Task as Student A

Student A deleted their own task using `DELETE /api/tasks/:taskId`.

**Expected Result:** `200 OK`

**Actual Result:** The task was successfully deleted.

![Delete Task](screenshots/25-delete-task-student-a.png)

### 6.26 Create Another Task for Deletion Authorization Testing

Student A created a separate task to test whether Student B could delete it.

**Expected Result:** `201 Created`

**Actual Result:** The test task was successfully created.

![Create Task for Delete Test](screenshots/26-create-task-for-delete-test-student-a.png)

### 6.27 Attempt to Delete Another User's Task

Student B attempted to delete the test task belonging to Student A.

**Expected Result:** `403 Forbidden`

**Actual Result:** The application rejected the deletion request because Student B did not own the parent project.

![Unauthorized Task Delete](screenshots/27-unauthorized-task-delete-student-b.png)

### 6.28 Update a Task Without an Authentication Token

The task update endpoint was tested without providing an Authorization Bearer token.

**Expected Result:** `401 Unauthorized`

**Actual Result:** The application rejected the request because authentication was not provided.

![Unauthenticated Task Update](screenshots/28-unauthenticated-task-update.png)

### 6.29 API Testing Summary

The Postman tests covered user authentication, project management, task management, and ownership validation.

The tests confirmed that users could perform operations on their own data while requests involving another user's projects or tasks were rejected.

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