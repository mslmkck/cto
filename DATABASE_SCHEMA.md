# Database Schema

## Overview

The fault management system uses PostgreSQL with Prisma ORM. The database consists of 6 main tables:

1. **companies** - Company information
2. **users** - User accounts with role-based access
3. **machines** - Machine inventory
4. **fault_requests** - Service request tickets
5. **fault_media** - File attachments for fault requests
6. **notifications** - User notifications

## Entity Relationship Diagram

```
┌─────────────────┐
│   companies     │
├─────────────────┤
│ id (PK)         │
│ name            │
│ description     │
│ contact_email   │
│ contact_phone   │
│ address         │
│ created_at      │
│ updated_at      │
└────────┬────────┘
         │
         │ 1:N
         │
    ┌────┴────────────────────────────────┐
    │                                     │
┌───┴────────────┐                 ┌─────┴──────────┐
│     users      │                 │    machines    │
├────────────────┤                 ├────────────────┤
│ id (PK)        │                 │ id (PK)        │
│ email (UQ)     │                 │ company_id (FK)│
│ password       │                 │ model_name     │
│ name           │                 │ category       │
│ role           │                 │ serial_number  │
│ company_id (FK)│                 │ description    │
│ created_at     │                 │ created_at     │
│ updated_at     │                 │ updated_at     │
└────┬───────────┘                 └────┬───────────┘
     │                                  │
     │ 1:N                              │ 1:N
     │                                  │
     └──────────┬───────────────────────┘
                │
            ┌───┴──────────────┐
            │ fault_requests   │
            ├──────────────────┤
            │ id (PK)          │
            │ user_id (FK)     │
            │ machine_id (FK)  │
            │ company_id (FK)  │
            │ title            │
            │ description      │
            │ status           │
            │ priority         │
            │ assigned_to (FK) │
            │ created_at       │
            │ updated_at       │
            │ completed_at     │
            └───┬──────────────┘
                │
                │ 1:N
                │
         ┌──────┴──────────────┐
         │   fault_media       │
         ├─────────────────────┤
         │ id (PK)             │
         │ fault_request_id(FK)│
         │ file_path           │
         │ file_type           │
         │ file_size           │
         │ uploaded_at         │
         └─────────────────────┘

      ┌────────────────┐
      │ notifications  │
      ├────────────────┤
      │ id (PK)        │
      │ user_id (FK)   │
      │ message        │
      │ is_read        │
      │ created_at     │
      └────────────────┘
          │
          │ N:1
          │
      (connects to users)
```

## Table Details

### companies

Stores company information.

| Column        | Type      | Constraints            | Description                    |
|---------------|-----------|------------------------|--------------------------------|
| id            | UUID      | PRIMARY KEY            | Unique identifier              |
| name          | TEXT      | NOT NULL               | Company name                   |
| description   | TEXT      | NULL                   | Company description            |
| contact_email | TEXT      | NOT NULL               | Primary contact email          |
| contact_phone | TEXT      | NULL                   | Contact phone number           |
| address       | TEXT      | NULL                   | Physical address               |
| created_at    | TIMESTAMP | NOT NULL, DEFAULT NOW  | Record creation timestamp      |
| updated_at    | TIMESTAMP | NOT NULL               | Record update timestamp        |

**Relations:**
- One company has many users
- One company has many machines
- One company has many fault requests

---

### users

Stores user accounts with authentication and role information.

| Column      | Type      | Constraints            | Description                    |
|-------------|-----------|------------------------|--------------------------------|
| id          | UUID      | PRIMARY KEY            | Unique identifier              |
| email       | TEXT      | UNIQUE, NOT NULL       | User email (login)             |
| password    | TEXT      | NOT NULL               | Hashed password (bcrypt)       |
| name        | TEXT      | NOT NULL               | User full name                 |
| role        | ENUM      | NOT NULL, DEFAULT USER | USER/COMPANY_ADMIN/SERVICE_TECH|
| company_id  | UUID      | FOREIGN KEY, NULL      | Reference to companies table   |
| created_at  | TIMESTAMP | NOT NULL, DEFAULT NOW  | Record creation timestamp      |
| updated_at  | TIMESTAMP | NOT NULL               | Record update timestamp        |

**Relations:**
- Many users belong to one company
- One user creates many fault requests
- One user (as tech) is assigned to many fault requests
- One user has many notifications

**Indexes:**
- UNIQUE on email

---

### machines

Stores machine inventory for companies.

| Column        | Type      | Constraints            | Description                    |
|---------------|-----------|------------------------|--------------------------------|
| id            | UUID      | PRIMARY KEY            | Unique identifier              |
| company_id    | UUID      | FOREIGN KEY, NOT NULL  | Reference to companies table   |
| model_name    | TEXT      | NOT NULL               | Machine model name             |
| category      | TEXT      | NOT NULL               | Machine category               |
| serial_number | TEXT      | NOT NULL               | Machine serial number          |
| description   | TEXT      | NULL                   | Machine description            |
| created_at    | TIMESTAMP | NOT NULL, DEFAULT NOW  | Record creation timestamp      |
| updated_at    | TIMESTAMP | NOT NULL               | Record update timestamp        |

**Relations:**
- Many machines belong to one company
- One machine has many fault requests

**Indexes:**
- UNIQUE on (company_id, serial_number)

---

### fault_requests

Stores service request tickets for machine faults.

| Column       | Type      | Constraints            | Description                    |
|--------------|-----------|------------------------|--------------------------------|
| id           | UUID      | PRIMARY KEY            | Unique identifier              |
| user_id      | UUID      | FOREIGN KEY, NOT NULL  | Reference to users (creator)   |
| machine_id   | UUID      | FOREIGN KEY, NOT NULL  | Reference to machines table    |
| company_id   | UUID      | FOREIGN KEY, NOT NULL  | Reference to companies table   |
| title        | TEXT      | NOT NULL               | Request title                  |
| description  | TEXT      | NOT NULL               | Detailed description           |
| status       | ENUM      | NOT NULL, DEFAULT PENDING | PENDING/IN_PROGRESS/COMPLETED/CANCELLED |
| priority     | ENUM      | NOT NULL, DEFAULT MEDIUM | LOW/MEDIUM/HIGH/CRITICAL     |
| assigned_to  | UUID      | FOREIGN KEY, NULL      | Reference to users (tech)      |
| created_at   | TIMESTAMP | NOT NULL, DEFAULT NOW  | Record creation timestamp      |
| updated_at   | TIMESTAMP | NOT NULL               | Record update timestamp        |
| completed_at | TIMESTAMP | NULL                   | Completion timestamp           |

**Relations:**
- Many fault requests belong to one user (creator)
- Many fault requests belong to one machine
- Many fault requests belong to one company
- Many fault requests are assigned to one user (technician)
- One fault request has many media files

**Cascade Rules:**
- ON DELETE CASCADE for user_id, machine_id, company_id
- ON DELETE SET NULL for assigned_to

---

### fault_media

Stores file attachments for fault requests.

| Column            | Type      | Constraints            | Description                    |
|-------------------|-----------|------------------------|--------------------------------|
| id                | UUID      | PRIMARY KEY            | Unique identifier              |
| fault_request_id  | UUID      | FOREIGN KEY, NOT NULL  | Reference to fault_requests    |
| file_path         | TEXT      | NOT NULL               | File system path               |
| file_type         | ENUM      | NOT NULL               | IMAGE/VIDEO                    |
| file_size         | INTEGER   | NOT NULL               | File size in bytes             |
| uploaded_at       | TIMESTAMP | NOT NULL, DEFAULT NOW  | Upload timestamp               |

**Relations:**
- Many media files belong to one fault request

**Cascade Rules:**
- ON DELETE CASCADE for fault_request_id

---

### notifications

Stores user notifications.

| Column     | Type      | Constraints            | Description                    |
|------------|-----------|------------------------|--------------------------------|
| id         | UUID      | PRIMARY KEY            | Unique identifier              |
| user_id    | UUID      | FOREIGN KEY, NOT NULL  | Reference to users table       |
| message    | TEXT      | NOT NULL               | Notification message           |
| is_read    | BOOLEAN   | NOT NULL, DEFAULT FALSE| Read status                    |
| created_at | TIMESTAMP | NOT NULL, DEFAULT NOW  | Record creation timestamp      |

**Relations:**
- Many notifications belong to one user

**Cascade Rules:**
- ON DELETE CASCADE for user_id

---

## Enums

### UserRole
```
USER            - Regular user who can create fault requests
COMPANY_ADMIN   - Company administrator with management permissions
SERVICE_TECH    - Service technician who handles fault requests
```

### FaultStatus
```
PENDING      - Newly created, not yet assigned
IN_PROGRESS  - Assigned and being worked on
COMPLETED    - Work completed
CANCELLED    - Request cancelled
```

### Priority
```
LOW      - Low priority issue
MEDIUM   - Medium priority issue
HIGH     - High priority issue
CRITICAL - Critical issue requiring immediate attention
```

### FileType
```
IMAGE - Image file (JPEG, PNG, GIF)
VIDEO - Video file (MP4, MOV, AVI)
```

---

## Indexes

The database includes the following indexes for performance:

1. **users.email** - UNIQUE index for fast email lookups during authentication
2. **machines.(company_id, serial_number)** - UNIQUE composite index to prevent duplicate serial numbers within a company
3. All foreign keys automatically have indexes for join performance

---

## Sample Queries

### Get all fault requests for a company with full details

```sql
SELECT 
  fr.*,
  u.name as creator_name,
  m.model_name,
  m.serial_number,
  tech.name as technician_name
FROM fault_requests fr
JOIN users u ON fr.user_id = u.id
JOIN machines m ON fr.machine_id = m.id
LEFT JOIN users tech ON fr.assigned_to = tech.id
WHERE fr.company_id = 'company-uuid'
ORDER BY fr.created_at DESC;
```

### Get machine statistics

```sql
SELECT 
  m.id,
  m.model_name,
  m.serial_number,
  COUNT(fr.id) as total_requests,
  COUNT(CASE WHEN fr.status = 'PENDING' THEN 1 END) as pending_requests,
  COUNT(CASE WHEN fr.status = 'COMPLETED' THEN 1 END) as completed_requests
FROM machines m
LEFT JOIN fault_requests fr ON m.id = fr.machine_id
GROUP BY m.id, m.model_name, m.serial_number;
```

### Get unread notifications for a user

```sql
SELECT * FROM notifications
WHERE user_id = 'user-uuid' AND is_read = false
ORDER BY created_at DESC;
```

---

## Migration Commands

```bash
# Generate Prisma Client
npx prisma generate

# Create and apply migration
npx prisma migrate dev --name migration_name

# Apply pending migrations (production)
npx prisma migrate deploy

# Reset database (development only - deletes all data)
npx prisma migrate reset

# View database in Prisma Studio
npx prisma studio
```
