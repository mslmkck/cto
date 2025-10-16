# Fault Management System

A comprehensive full-stack machine fault and service request management system built with modern technologies.

## 🚀 Tech Stack

### Frontend
- **Next.js 14+** with App Router
- **TypeScript** for type safety
- **Tailwind CSS** for styling
- **Axios** for API communication

### Backend
- **Node.js** + **Express.js** with TypeScript
- **Prisma ORM** for database management
- **PostgreSQL** as the database
- **JWT** for authentication
- **Bcrypt** for password hashing
- **Multer** for file uploads

## 📋 Features

- User authentication (JWT-based)
- Role-based access control (User, Company Admin, Service Tech)
- Company management
- Machine inventory management
- Fault request creation and tracking
- File upload support (images and videos)
- Real-time notifications
- Status tracking (Pending, In Progress, Completed, Cancelled)
- Priority levels (Low, Medium, High, Critical)

## 🗄️ Database Schema

### Tables

#### users
- User authentication and profile information
- Roles: USER, COMPANY_ADMIN, SERVICE_TECH

#### companies
- Company information and contact details

#### machines
- Machine inventory with serial numbers
- Linked to companies

#### fault_requests
- Service requests with status tracking
- Priority management
- Technician assignment

#### fault_media
- File attachments (images/videos)
- Linked to fault requests

#### notifications
- User notifications
- Read/unread status

## 🛠️ Installation

### Prerequisites

- Node.js >= 18.0.0
- npm >= 9.0.0
- PostgreSQL database

### 1. Clone the repository

```bash
git clone <repository-url>
cd fault-management-system
```

### 2. Install dependencies

```bash
npm install
```

This will install dependencies for both frontend and backend using workspaces.

Alternatively, install separately:

```bash
cd backend && npm install
cd ../frontend && npm install
```

### 3. Set up environment variables

#### Backend (.env)

Create a `.env` file in the `backend` directory:

```bash
cd backend
cp .env.example .env
```

Edit `.env` with your configuration:

```env
# Server Configuration
PORT=5000
NODE_ENV=development

# Database
DATABASE_URL="postgresql://username:password@localhost:5432/fault_management?schema=public"

# JWT Configuration
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
JWT_EXPIRES_IN=7d

# CORS
CORS_ORIGIN=http://localhost:3000

# File Upload
MAX_FILE_SIZE=10485760
UPLOAD_DIR=uploads
```

#### Frontend (.env.local)

Create a `.env.local` file in the `frontend` directory:

```bash
cd frontend
cp .env.example .env.local
```

Edit `.env.local`:

```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

### 4. Set up the database

#### Create PostgreSQL database

```bash
createdb fault_management
```

Or using psql:

```sql
CREATE DATABASE fault_management;
```

#### Run migrations

```bash
cd backend
npm run prisma:generate
npm run prisma:migrate
```

This will create all the necessary tables in your PostgreSQL database.

#### Seed the database (optional)

```bash
npm run prisma:seed
```

This will create test data including:
- 2 companies
- 3 users (admin, technician, regular user)
- 3 machines
- 2 fault requests
- Sample notifications

**Test Users:**
- Admin: `admin@techindustries.com` / `password123`
- Technician: `tech@service.com` / `password123`
- User: `user@techindustries.com` / `password123`

### 5. Start the development servers

#### Option 1: Start both servers concurrently

From the root directory:

```bash
npm run dev
```

#### Option 2: Start servers separately

Terminal 1 (Backend):
```bash
cd backend
npm run dev
```

Terminal 2 (Frontend):
```bash
cd frontend
npm run dev
```

The application will be available at:
- Frontend: http://localhost:3000
- Backend API: http://localhost:5000
- API Health Check: http://localhost:5000/api/health

## 📦 Build for Production

### Build both projects

```bash
npm run build
```

### Build separately

```bash
cd backend && npm run build
cd frontend && npm run build
```

### Start production servers

```bash
# Backend
cd backend && npm start

# Frontend
cd frontend && npm start
```

## 🔧 Available Scripts

### Root Directory

- `npm run dev` - Start both frontend and backend in development mode
- `npm run build` - Build both projects
- `npm run prisma:migrate` - Run database migrations
- `npm run prisma:studio` - Open Prisma Studio (database GUI)
- `npm run prisma:seed` - Seed the database with test data

### Backend

- `npm run dev` - Start development server with hot reload
- `npm run build` - Build TypeScript to JavaScript
- `npm start` - Start production server
- `npm run prisma:migrate` - Run database migrations
- `npm run prisma:generate` - Generate Prisma Client
- `npm run prisma:studio` - Open Prisma Studio
- `npm run prisma:seed` - Seed database

### Frontend

- `npm run dev` - Start Next.js development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint

## 📡 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (authenticated)

### Users
- `GET /api/users` - Get all users (admin/tech only)
- `GET /api/users/:id` - Get user by ID
- `PUT /api/users/:id` - Update user
- `DELETE /api/users/:id` - Delete user (admin only)

### Companies
- `GET /api/companies` - Get all companies
- `GET /api/companies/:id` - Get company by ID
- `POST /api/companies` - Create company (admin only)
- `PUT /api/companies/:id` - Update company (admin only)
- `DELETE /api/companies/:id` - Delete company (admin only)

### Machines
- `GET /api/machines` - Get all machines
- `GET /api/machines/:id` - Get machine by ID
- `POST /api/machines` - Create machine (admin only)
- `PUT /api/machines/:id` - Update machine (admin only)
- `DELETE /api/machines/:id` - Delete machine (admin only)

### Fault Requests
- `GET /api/fault-requests` - Get all fault requests
- `GET /api/fault-requests/:id` - Get fault request by ID
- `POST /api/fault-requests` - Create fault request
- `PUT /api/fault-requests/:id` - Update fault request
- `DELETE /api/fault-requests/:id` - Delete fault request
- `POST /api/fault-requests/:id/media` - Upload media files

### Notifications
- `GET /api/notifications` - Get user notifications
- `PUT /api/notifications/:id/read` - Mark notification as read
- `DELETE /api/notifications/:id` - Delete notification

## 🔐 Authentication

The API uses JWT (JSON Web Tokens) for authentication. Include the token in the Authorization header:

```
Authorization: Bearer <your-jwt-token>
```

## 📁 Project Structure

```
fault-management-system/
├── backend/
│   ├── prisma/
│   │   ├── schema.prisma
│   │   └── seed.ts
│   ├── src/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── routes/
│   │   ├── utils/
│   │   └── index.ts
│   ├── uploads/
│   ├── package.json
│   ├── tsconfig.json
│   └── .env.example
├── frontend/
│   ├── src/
│   │   ├── app/
│   │   │   ├── layout.tsx
│   │   │   ├── page.tsx
│   │   │   └── globals.css
│   │   ├── components/
│   │   ├── lib/
│   │   ├── types/
│   │   └── hooks/
│   ├── package.json
│   ├── tsconfig.json
│   ├── tailwind.config.ts
│   └── .env.example
├── package.json
├── .gitignore
└── README.md
```

## 🎨 User Roles

### USER
- Create fault requests
- View their own requests
- Upload media files
- Receive notifications

### COMPANY_ADMIN
- All USER permissions
- Manage company information
- Manage machines
- View all company fault requests
- Manage users in their company

### SERVICE_TECH
- View all fault requests
- Get assigned to requests
- Update request status
- View all companies and machines

## 📝 Database Migration Commands

```bash
# Generate Prisma Client
npx prisma generate

# Create a new migration
npx prisma migrate dev --name migration_name

# Apply migrations
npx prisma migrate deploy

# Reset database (WARNING: deletes all data)
npx prisma migrate reset

# Open Prisma Studio
npx prisma studio
```

## 🐛 Troubleshooting

### Database connection issues
- Ensure PostgreSQL is running
- Verify DATABASE_URL in `.env`
- Check database exists: `psql -l`

### Port already in use
- Backend (5000): `lsof -ti:5000 | xargs kill -9`
- Frontend (3000): `lsof -ti:3000 | xargs kill -9`

### Prisma issues
- Delete `node_modules/.prisma` and run `npx prisma generate`
- Reset database: `npx prisma migrate reset`

### Upload directory issues
- Ensure `uploads/` directory exists in backend
- Check permissions: `chmod 755 uploads/`

## 🔒 Security Notes

- Change JWT_SECRET in production
- Use strong passwords
- Enable HTTPS in production
- Set up proper CORS policies
- Implement rate limiting
- Regular security updates

## 📄 License

ISC

## 👥 Support

For issues and questions, please create an issue in the repository.
