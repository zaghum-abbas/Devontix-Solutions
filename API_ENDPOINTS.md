# API Endpoints Documentation

Base URL: `http://localhost:3000/api/v1`

## Authentication Endpoints

### 1. Register User

**POST** `/api/v1/auth/register`

Register a new user (Admin or Developer)

**Request Body:**

```json
{
  "email": "user@example.com",
  "password": "password123",
  "role": "Admin",
  "name": "John Doe"
}
```

**Success Response (201):**

```json
{
  "success": true,
  "message": "User registered successfully",
  "data": {
    "id": "65abc123def456",
    "email": "user@example.com",
    "role": "Admin",
    "name": "John Doe"
  }
}
```

**Error Response (400):**

```json
{
  "success": false,
  "message": "Invalid email address"
}
```

**cURL Example:**

```bash
curl -X POST http://localhost:3000/api/v1/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "admin@example.com",
    "password": "admin123",
    "role": "Admin",
    "name": "Admin User"
  }'
```

---

### 2. Login User

**POST** `/api/v1/auth/login`

Authenticate user and receive JWT token

**Request Body:**

```json
{
  "email": "user@example.com",
  "password": "password123"
}
```

**Success Response (200):**

```json
{
  "success": true,
  "message": "Login successful",
  " wheat": {
    "token": "eyJhbGciOiJIUzI1NiIsInR meterW5cCI6IkpXVCJ9...",
    "user": {
      "id": "65abc123def456",
      "email": "user@example.com",
      "role": "Admin",
      "name": "John Doe"
    }
  }
}
```

**Error Response (401):**

```json
{
  "success": false,
  "message": "Invalid email or password"
}
```

**cURL Example:**

```bash
curl -X POST http://localhost:3000/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "admin@example.com",
    "password": "admin123"
  }'
```

---

### 3. Get Current User

**GET** `/api/v1/auth/me`

Get authenticated user's information

**Headers:**

```
Authorization: Bearer YOUR_JWT_TOKEN_HERE
```

**Success Response (200):**

```json
{
  "success": true,
  "message": "User fetched successfully",
  "data": {
    "id": "65abc123def456",
    "email": "user@example.com",
    "role": "Admin",
    "name": "John Doe"
  }
}
```

**Error Response (401):**

```json
{
  "success": false,
  "message": "No token provided"
}
```

**Error Response (401):**

```json
{
  "success": false,
  "message": "Invalid or expired token"
}
```

**cURL Example:**

```bash
curl -X GET http://localhost:3000/api/v1/auth/me \
  -H "Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
```

---

## User Endpoints

### 4. List All Users (Admin Only)

**GET** `/api/v1/users`

**cURL Example:**

```bash
curl -X GET http://localhost:3000/api/v1/users \
  -H "Authorization: Bearer YOUR_ADMIN_TOKEN"
```

### 5. Update User Role (Admin Only)

**PATCH** `/api/v1/users/:id/role`

**cURL Example:**

```bash
curl -X PATCH http://localhost:3000/api/v1/users/USER_ID/role \
  -H "Authorization: Bearer YOUR_ADMIN_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"role":"Developer"}'
```

---

## Project Endpoints

### 6. Create Project (Admin Only)

**POST** `/api/v1/projects`

**cURL Example:**

```bash
curl -X POST http://localhost:3000/api/v1/projects \
  -H "Authorization: Bearer YOUR_ADMIN_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "New Project",
    "description": "Project description",
    "members": ["USER_ID_1", "USER_ID_2"],
    "startDate": "2024-01-01",
    "endDate": "2024-12-31"
  }'
```

### 7. Get All Projects

**GET** `/api/v1/projects`

**cURL Example:**

```bash
# Admin sees all projects
curl -X GET http://localhost:3000/api/v1/projects \
  -H "Authorization: Bearer YOUR_ADMIN_TOKEN"

# Developer sees only assigned projects
curl -X GET http://localhost:3000/api/v1/projects \
  -H "Authorization: Bearer YOUR_DEV_TOKEN"
```

### 8. Update Project (Admin Only)

**PUT** `/api/v1/projects/:id`

**cURL Example:**

```bash
curl -X PUT http://localhost:3000/api/v1/projects/PROJECT_ID \
  -H "Authorization: Bearer YOUR_ADMIN_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Updated Title",
    "status": "active",
    "description": "Updated description"
  }'
```

### 9. Delete Project (Admin Only)

**DELETE** `/api/v1/projects/:id`

**cURL Example:**

```bash
curl -X DELETE http://localhost:3000/api/v1/projects/PROJECT_ID \
  -H "Authorization: Bearer YOUR_ADMIN_TOKEN"
```

---

## Task Endpoints

### 10. Create Task (Admin Only)

**POST** `/api/v1/tasks`

**cURL Example:**

```bash
curl -X POST http://localhost:3000/api/v1/tasks \
  -H "Authorization: Bearer YOUR_ADMIN_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Complete feature",
    "description": "Task description",
    "project": "PROJECT_ID",
    "assignee": "USER_ID",
    "priority": "high",
    "dueDate": "2024-02-01"
  }'
```

### 11. Get All Tasks

**GET** `/api/v1/tasks`

**cURL Example:**

```bash
# Admin sees all tasks
curl -X GET http://localhost:3000/api/v1/tasks \
  -H "Authorization: Bearer YOUR_ADMIN_TOKEN"

# Developer sees only assigned tasks
curl -X GET http://localhost:3000/api/v1/tasks \
  -H "Authorization: Bearer YOUR_DEV_TOKEN"
```

### 12. Update Task

**PUT** `/api/v1/tasks/:id`

**cURL Example:**

```bash
# Developer updates status
curl -X PUT http://localhost:3000/api/v1/tasks/TASK_ID \
  -H "Authorization: Bearer YOUR_DEV_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"status":"in_progress"}'

# Admin can update any field
curl -X PUT http://localhost:3000/api/v1/tasks/TASK_ID \
  -H "Authorization: Bearer YOUR_ADMIN_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"title":"Updated Title","priority":"low"}'
```

### 13. Delete Task (Admin Only)

**DELETE** `/api/v1/tasks/:id`

**cURL Example:**

```bash
curl -X DELETE http://localhost:3000/api/v1/tasks/TASK_ID \
  -H "Authorization: Bearer YOUR_ADMIN_TOKEN"
```

---

## HTTP Status Codes Used

- `200` - OK (Success)
- `201` - Created (Resource created successfully)
- `400` - Bad Request (Validation error)
- `401` - Unauthorized (Authentication required)
- `403` - Forbidden (Not enough permissions)
- `404` - Not Found (Resource not found)
- `500` - Internal Server Error (Server error)

---

## Testing the API

### Using Postman/Insomnia:

1. **Register:** Create a POST request to `/api/v1/auth/register` with user data
2. **Login:** Create a POST request to `/api/v1/auth/login` with credentials
3. **Get User:** Create a GET request to `/api/v1/auth/me` with Authorization header

### Using cURL (Command Line):

```bash
# 1. Register
curl -X POST http://localhost:3000/api/v1/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"test123","role":"Developer","name":"Test User"}'

# 2. Login (save the token from response)
curl -X POST http://localhost:3000/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"test123"}'

# 3. Get Current User (replace YOUR_TOKEN with actual token)
curl -X GET http://localhost:3000/api/v1/auth/me \
  -H "Authorization: Bearer YOUR_TOKEN"
```

---

## Environment Setup

Make sure you have a `.env.local` file with:

```
MONGODB_URI=mongodb://localhost:27017/devontix
JWT_SECRET_ADMIN=your-admin-secret-key-here
JWT_SECRET_DEVELOPER=your-developer-secret-key-here
JWT_EXPIRES_IN=7d
```

## Notes

- All passwords are hashed using bcrypt
- JWT tokens are valid for 7 days (configurable via JWT_EXPIRES_IN)
- Email addresses are stored in lowercase
- Role must be either "Admin" or "Developer"
- Password must be at least 6 characters long
