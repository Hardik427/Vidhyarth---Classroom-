# Vidhyarth - Educational Learning Management System

> A comprehensive, full-stack learning management system built with modern web technologies, designed to streamline education delivery, assignment management, and student progress tracking.

## 📋 Table of Contents

- [Overview](#overview)
- [Key Features](#key-features)
- [Tech Stack](#tech-stack)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Environment Setup](#environment-setup)
- [Running the Application](#running-the-application)
- [Project Structure](#project-structure)
- [API Documentation](#api-documentation)
- [Authentication](#authentication)
- [Contributing](#contributing)
- [License](#license)

## 🎯 Overview

Vidhyarth is a modern educational platform that empowers teachers to create and manage classes, distribute assignments, and track student progress efficiently. Students can browse classes, enroll in courses, and submit assignments seamlessly. Administrators have full control over user management and platform analytics.

## ✨ Key Features

### For Teachers
- 📚 Create and manage multiple classes
- 📝 Create and distribute assignments with deadlines
- 👥 Monitor class enrollment and student progress
- 📊 View assignment submission status and analytics
- 🔍 Track individual student performance

### For Students
- 🏫 Browse and enroll in available classes
- 📖 Access class materials and assignments
- ✍️ Submit assignments with file uploads
- 📅 Track assignment deadlines
- 📊 Monitor personal progress and grades

### For Administrators
- 👥 Manage user accounts (create, edit, delete)
- 🏢 Manage class creation and modifications
- 📈 View platform statistics and analytics
- 🔐 Control user roles and permissions
- 📋 Audit and monitor platform activity

## 🛠️ Tech Stack

### Frontend
- **Framework**: [Next.js 15](https://nextjs.org/) - React framework with SSR
- **Styling**: [Tailwind CSS](https://tailwindcss.com/) - Utility-first CSS framework
- **Animations**: [Framer Motion](https://www.framer.com/motion/) - Smooth animations
- **Icons**: [React Icons](https://react-icons.github.io/react-icons/) - Icon library
- **Language**: [TypeScript](https://www.typescriptlang.org/) - Type safety

### Backend
- **Runtime**: Node.js with Next.js API Routes
- **Database**: [MongoDB](https://www.mongodb.com/) - NoSQL database
- **Authentication**: [JWT](https://jwt.io/) + [bcrypt](https://www.npmjs.com/package/bcrypt)
- **Authorization**: [NextAuth](https://next-auth.js.org/) (optional)

### Development Tools
- **Package Manager**: [pnpm](https://pnpm.io/) - Fast, disk space efficient package manager
- **Linting**: [ESLint](https://eslint.org/) - Code quality
- **Build**: Next.js built-in build system

## 📦 Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v18.0.0 or higher)
- **pnpm** (v10.0.0 or higher) - [Install pnpm](https://pnpm.io/installation)
- **MongoDB Atlas Account** - [Create free account](https://www.mongodb.com/cloud/atlas)
- **Git** - For version control

## 🚀 Installation

1. **Clone the Repository**
   ```bash
   git clone https://github.com/yourusername/vidhyarth.git
   cd vidhyarth
   ```

2. **Install Dependencies**
   ```bash
   pnpm install
   ```

## 🔑 Environment Setup

1. **Create `.env.local` file** in the project root:
   ```bash
   cp .env.example .env.local
   ```

2. **Configure Environment Variables**
   ```env
   # MongoDB Configuration
   MONGO_URL=mongodb+srv://username:password@cluster.mongodb.net/vidhyarth?retryWrites=true&w=majority

   # JWT Configuration
   JWT_SECRET=your-super-secret-jwt-key-change-this-in-production

   # Node Environment
   NODE_ENV=development
   ```

3. **MongoDB Atlas Setup**
   - Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
   - Create a new cluster
   - Add your IP address to Network Access (or use 0.0.0.0/0 for development)
   - Create a database user
   - Get your connection string and add to `.env.local`

## ▶️ Running the Application

### Development Mode
```bash
pnpm dev
```
The application will be available at [http://localhost:3000](http://localhost:3000)

### Production Build
```bash
pnpm build
pnpm start
```

### Linting
```bash
pnpm lint
```

## 📂 Project Structure

```
src/
├── app/
│   ├── (public)/              # Public routes (guest access)
│   │   ├── dashboard/         # Public dashboard
│   │   ├── classes/           # Browse classes
│   │   └── assignment/        # View assignments
│   ├── (teacher)/             # Teacher routes (protected)
│   │   ├── create-class/      # Create new class
│   │   ├── teacher-classes/   # Manage classes
│   │   ├── teacher-assignments/ # Manage assignments
│   │   └── teacher-dashboard/ # Teacher dashboard
│   ├── admin/                 # Admin routes (protected)
│   │   ├── dashboard/         # Admin statistics
│   │   ├── manage-users/      # User management
│   │   └── manage-classes/    # Class management
│   ├── api/                   # API routes
│   │   ├── auth/              # Authentication endpoints
│   │   ├── classes/           # Class management API
│   │   ├── assignments/       # Assignment API
│   │   └── admin/             # Admin API
│   ├── login/                 # Login page
│   └── register/              # Registration page
├── components/                # Reusable React components
├── context/                   # React Context (state management)
├── lib/                       # Utility functions
│   ├── db.ts                  # MongoDB connection
│   └── jwt.ts                 # JWT utilities
├── middleware/                # Next.js middleware
├── models/                    # Mongoose schemas
│   ├── user.model.ts
│   ├── class.model.ts
│   ├── assignment.model.ts
│   └── submission.model.ts
└── globals.css                # Global styles
```

## 🔌 API Documentation

### Authentication Endpoints

#### Register
```
POST /api/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "securePassword123",
  "role": "student" | "teacher" | "admin"
}
```

#### Login
```
POST /api/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "securePassword123"
}

Response:
{
  "message": "Login successful",
  "token": "jwt_token",
  "user": {
    "_id": "user_id",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "student"
  }
}
```

#### Logout
```
GET /api/logout
```

### Class Endpoints

#### Create Class
```
POST /api/class/create
Authorization: Bearer {token}

{
  "className": "Advanced JavaScript",
  "description": "Learn advanced JS concepts",
  "capacity": 50
}
```

#### Get Classes
```
GET /api/class/created              # Teacher: get own classes
GET /api/student/classes            # Student: get enrolled classes
GET /api/class/allstudents?id={id}  # Get class students
```

#### Delete Class
```
DELETE /api/class/delete/{id}
Authorization: Bearer {token}
```

### Assignment Endpoints

#### Create Assignment
```
POST /api/class/{id}/assignments/new
Authorization: Bearer {token}

{
  "title": "Assignment 1",
  "description": "Complete the exercises",
  "dueDate": "2024-05-15T23:59:59Z"
}
```

#### Get Assignments
```
GET /api/assignments/{id}           # Get assignment details
GET /api/class/{id}/assignments     # Get class assignments
```

#### Submit Assignment
```
POST /api/assignments/{id}/submit
Authorization: Bearer {token}
Content-Type: multipart/form-data

{
  "submission": File
}
```

## 🔐 Authentication

The application uses **JWT (JSON Web Tokens)** for authentication:

1. User logs in with email and password
2. Server validates credentials and generates JWT token
3. Token is stored securely in HttpOnly cookie
4. Token included in subsequent API requests via `Authorization` header
5. Server validates token before processing requests

### User Roles
- **Student**: Access to classes, assignments, and submissions
- **Teacher**: Can create classes, manage assignments, view submissions
- **Admin**: Full platform access including user and class management

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 📞 Support

For support, email support@vidhyarth.com or open an issue on GitHub.

---

**Made with ❤️ by the Vidhyarth Team**
