# API Documentation

Base URL: `http://localhost:5000/api`

## Authentication

All authenticated endpoints require a JWT token in the Authorization header:
```
Authorization: Bearer <token>
```

## Endpoints

### Health Check

#### GET /health
Check API status

**Response:**
```json
{
  "status": "OK",
  "message": "API is running"
}
```

---

## Authentication Endpoints

### POST /auth/register
Register a new user

**Request Body:**
```json
{
  "email": "user@example.com",
  "password": "password123",
  "name": "John Doe",
  "role": "USER",
  "companyId": "uuid-optional"
}
```

**Response:**
```json
{
  "user": {
    "id": "uuid",
    "email": "user@example.com",
    "name": "John Doe",
    "role": "USER",
    "companyId": null,
    "createdAt": "2023-01-01T00:00:00.000Z"
  },
  "token": "jwt-token"
}
```

### POST /auth/login
Login user

**Request Body:**
```json
{
  "email": "user@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "user": {
    "id": "uuid",
    "email": "user@example.com",
    "name": "John Doe",
    "role": "USER",
    "companyId": null,
    "company": null
  },
  "token": "jwt-token"
}
```

### GET /auth/me
Get current user info (requires authentication)

**Response:**
```json
{
  "id": "uuid",
  "email": "user@example.com",
  "name": "John Doe",
  "role": "USER",
  "companyId": null,
  "company": null,
  "createdAt": "2023-01-01T00:00:00.000Z",
  "updatedAt": "2023-01-01T00:00:00.000Z"
}
```

---

## Users Endpoints

### GET /users
Get all users (requires COMPANY_ADMIN or SERVICE_TECH role)

**Query Parameters:**
- `companyId`: Filter by company ID
- `role`: Filter by role

**Response:**
```json
[
  {
    "id": "uuid",
    "email": "user@example.com",
    "name": "John Doe",
    "role": "USER",
    "companyId": "uuid",
    "company": {...},
    "createdAt": "2023-01-01T00:00:00.000Z",
    "updatedAt": "2023-01-01T00:00:00.000Z"
  }
]
```

### GET /users/:id
Get user by ID

**Response:**
```json
{
  "id": "uuid",
  "email": "user@example.com",
  "name": "John Doe",
  "role": "USER",
  "companyId": "uuid",
  "company": {...},
  "createdAt": "2023-01-01T00:00:00.000Z",
  "updatedAt": "2023-01-01T00:00:00.000Z"
}
```

### PUT /users/:id
Update user

**Request Body:**
```json
{
  "name": "Updated Name",
  "email": "newemail@example.com",
  "password": "newpassword",
  "role": "COMPANY_ADMIN",
  "companyId": "uuid"
}
```

### DELETE /users/:id
Delete user (requires COMPANY_ADMIN role)

**Response:**
```json
{
  "message": "User deleted successfully"
}
```

---

## Companies Endpoints

### GET /companies
Get all companies

**Response:**
```json
[
  {
    "id": "uuid",
    "name": "Tech Industries Ltd.",
    "description": "Leading manufacturing company",
    "contactEmail": "contact@techindustries.com",
    "contactPhone": "+1234567890",
    "address": "123 Industrial Ave",
    "createdAt": "2023-01-01T00:00:00.000Z",
    "updatedAt": "2023-01-01T00:00:00.000Z",
    "_count": {
      "users": 5,
      "machines": 10,
      "faultRequests": 15
    }
  }
]
```

### GET /companies/:id
Get company by ID

**Response:**
```json
{
  "id": "uuid",
  "name": "Tech Industries Ltd.",
  "description": "Leading manufacturing company",
  "contactEmail": "contact@techindustries.com",
  "contactPhone": "+1234567890",
  "address": "123 Industrial Ave",
  "users": [...],
  "machines": [...],
  "_count": {
    "faultRequests": 15
  },
  "createdAt": "2023-01-01T00:00:00.000Z",
  "updatedAt": "2023-01-01T00:00:00.000Z"
}
```

### POST /companies
Create company (requires COMPANY_ADMIN role)

**Request Body:**
```json
{
  "name": "New Company",
  "description": "Company description",
  "contactEmail": "contact@company.com",
  "contactPhone": "+1234567890",
  "address": "123 Street"
}
```

### PUT /companies/:id
Update company (requires COMPANY_ADMIN role)

**Request Body:**
```json
{
  "name": "Updated Company Name",
  "description": "Updated description",
  "contactEmail": "newcontact@company.com",
  "contactPhone": "+0987654321",
  "address": "456 New Street"
}
```

### DELETE /companies/:id
Delete company (requires COMPANY_ADMIN role)

**Response:**
```json
{
  "message": "Company deleted successfully"
}
```

---

## Machines Endpoints

### GET /machines
Get all machines

**Query Parameters:**
- `companyId`: Filter by company ID
- `category`: Filter by category

**Response:**
```json
[
  {
    "id": "uuid",
    "companyId": "uuid",
    "modelName": "Industrial Press X200",
    "category": "Press Machine",
    "serialNumber": "IPX200-2023-001",
    "description": "Heavy-duty industrial press",
    "company": {...},
    "_count": {
      "faultRequests": 5
    },
    "createdAt": "2023-01-01T00:00:00.000Z",
    "updatedAt": "2023-01-01T00:00:00.000Z"
  }
]
```

### GET /machines/:id
Get machine by ID

**Response:**
```json
{
  "id": "uuid",
  "companyId": "uuid",
  "modelName": "Industrial Press X200",
  "category": "Press Machine",
  "serialNumber": "IPX200-2023-001",
  "description": "Heavy-duty industrial press",
  "company": {...},
  "faultRequests": [...],
  "createdAt": "2023-01-01T00:00:00.000Z",
  "updatedAt": "2023-01-01T00:00:00.000Z"
}
```

### POST /machines
Create machine (requires COMPANY_ADMIN role)

**Request Body:**
```json
{
  "companyId": "uuid",
  "modelName": "New Machine Model",
  "category": "Category",
  "serialNumber": "SN-2023-001",
  "description": "Machine description"
}
```

### PUT /machines/:id
Update machine (requires COMPANY_ADMIN role)

**Request Body:**
```json
{
  "modelName": "Updated Model Name",
  "category": "Updated Category",
  "serialNumber": "Updated-SN",
  "description": "Updated description"
}
```

### DELETE /machines/:id
Delete machine (requires COMPANY_ADMIN role)

**Response:**
```json
{
  "message": "Machine deleted successfully"
}
```

---

## Fault Requests Endpoints

### GET /fault-requests
Get all fault requests

**Query Parameters:**
- `companyId`: Filter by company ID
- `status`: Filter by status (PENDING, IN_PROGRESS, COMPLETED, CANCELLED)
- `userId`: Filter by user ID
- `machineId`: Filter by machine ID

**Response:**
```json
[
  {
    "id": "uuid",
    "userId": "uuid",
    "machineId": "uuid",
    "companyId": "uuid",
    "title": "Press machine making unusual noise",
    "description": "The hydraulic press is making a grinding noise",
    "status": "IN_PROGRESS",
    "priority": "HIGH",
    "assignedTo": "uuid",
    "user": {...},
    "machine": {...},
    "company": {...},
    "assignedTech": {...},
    "media": [...],
    "createdAt": "2023-01-01T00:00:00.000Z",
    "updatedAt": "2023-01-01T00:00:00.000Z",
    "completedAt": null
  }
]
```

### GET /fault-requests/:id
Get fault request by ID

**Response:**
```json
{
  "id": "uuid",
  "userId": "uuid",
  "machineId": "uuid",
  "companyId": "uuid",
  "title": "Press machine making unusual noise",
  "description": "The hydraulic press is making a grinding noise",
  "status": "IN_PROGRESS",
  "priority": "HIGH",
  "assignedTo": "uuid",
  "user": {...},
  "machine": {...},
  "company": {...},
  "assignedTech": {...},
  "media": [...],
  "createdAt": "2023-01-01T00:00:00.000Z",
  "updatedAt": "2023-01-01T00:00:00.000Z",
  "completedAt": null
}
```

### POST /fault-requests
Create fault request

**Request Body:**
```json
{
  "machineId": "uuid",
  "companyId": "uuid",
  "title": "Machine issue",
  "description": "Detailed description of the issue",
  "priority": "MEDIUM"
}
```

### PUT /fault-requests/:id
Update fault request

**Request Body:**
```json
{
  "title": "Updated title",
  "description": "Updated description",
  "status": "IN_PROGRESS",
  "priority": "HIGH",
  "assignedTo": "uuid"
}
```

### DELETE /fault-requests/:id
Delete fault request

**Response:**
```json
{
  "message": "Fault request deleted successfully"
}
```

### POST /fault-requests/:id/media
Upload media files for fault request

**Content-Type:** `multipart/form-data`

**Form Data:**
- `files`: Array of files (max 5 files)

**Response:**
```json
[
  {
    "id": "uuid",
    "faultRequestId": "uuid",
    "filePath": "uploads/file-1234567890.jpg",
    "fileType": "IMAGE",
    "fileSize": 12345,
    "uploadedAt": "2023-01-01T00:00:00.000Z"
  }
]
```

---

## Notifications Endpoints

### GET /notifications
Get user notifications

**Response:**
```json
[
  {
    "id": "uuid",
    "userId": "uuid",
    "message": "New fault request created",
    "isRead": false,
    "createdAt": "2023-01-01T00:00:00.000Z"
  }
]
```

### PUT /notifications/:id/read
Mark notification as read

**Response:**
```json
{
  "id": "uuid",
  "userId": "uuid",
  "message": "New fault request created",
  "isRead": true,
  "createdAt": "2023-01-01T00:00:00.000Z"
}
```

### DELETE /notifications/:id
Delete notification

**Response:**
```json
{
  "message": "Notification deleted successfully"
}
```

---

## Error Responses

All endpoints return appropriate HTTP status codes with error messages:

**400 Bad Request:**
```json
{
  "error": "Validation error message"
}
```

**401 Unauthorized:**
```json
{
  "error": "No token provided"
}
```

**403 Forbidden:**
```json
{
  "error": "Forbidden: Insufficient permissions"
}
```

**404 Not Found:**
```json
{
  "error": "Resource not found"
}
```

**500 Internal Server Error:**
```json
{
  "error": "Internal server error"
}
```

---

## Enums

### UserRole
- `USER`
- `COMPANY_ADMIN`
- `SERVICE_TECH`

### FaultStatus
- `PENDING`
- `IN_PROGRESS`
- `COMPLETED`
- `CANCELLED`

### Priority
- `LOW`
- `MEDIUM`
- `HIGH`
- `CRITICAL`

### FileType
- `IMAGE`
- `VIDEO`
