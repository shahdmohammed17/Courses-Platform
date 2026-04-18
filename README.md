# Courses Platform API

A comprehensive backend API for an online courses platform built with Node.js, Express, and MongoDB. This platform allows teachers to create and manage courses, students to enroll and access content, and administrators to oversee the system.

## Features

- **User Management**: Registration, authentication, and role-based access (Student, Teacher, Admin)
- **Course Management**: Create, update, delete courses with thumbnails and categories
- **Session Management**: Organize course content into sessions with video uploads
- **Enrollment System**: Students can enroll in courses and track progress
- **Question Bank**: Teachers can add quiz questions to sessions
- **File Uploads**: Support for video, PDF, and image uploads
- **Authentication & Authorization**: JWT-based auth with role-based permissions
- **Admin Panel**: Administrative controls for user and content management

## Tech Stack

- **Backend**: Node.js, Express.js
- **Database**: MongoDB with Mongoose ODM
- **Authentication**: JWT (JSON Web Tokens)
- **Validation**: Joi
- **File Upload**: Multer
- **Security**: bcrypt for password hashing
- **Logging**: Morgan
- **CORS**: Enabled for cross-origin requests

## Prerequisites

- Node.js (v16 or higher)
- MongoDB (local or cloud instance)
- npm or yarn

## Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd "Courses Platform --need edite"
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the root directory with the following variables:
```env
PORT=3000
MONGO_URI=mongodb://localhost:27017/courses_platform
JWT_SECRET=your_jwt_secret_key
JWT_EXPIRE=7d
```

4. Start the development server:
```bash
npm run dev
```

The server will start on `http://localhost:3000`

## API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login

### Users
- `GET /api/users` - Get all users (Admin only)
- `GET /api/users/:id` - Get user by ID
- `PATCH /api/users/:id/ban` - Ban user (Admin only)
- `PATCH /api/users/:id/unban` - Unban user (Admin only)
- `DELETE /api/users/:id` - Delete user (Admin only)

### Courses
- `GET /api/courses` - Get all courses (Public)
- `GET /api/courses/:id` - Get course by ID (Public)
- `POST /api/courses` - Create course (Teacher only)
- `PUT /api/courses/:id` - Update course (Teacher only)
- `DELETE /api/courses/:id` - Delete course (Teacher only)
- `GET /api/courses/my` - Get teacher's courses (Teacher only)

### Sessions
- `GET /api/courses/:courseId/sessions` - Get course sessions
- `GET /api/sessions/:id` - Get session by ID
- `POST /api/courses/:courseId/sessions` - Create session (Teacher only)
- `PUT /api/sessions/:id` - Update session (Teacher only)
- `DELETE /api/sessions/:id` - Delete session (Teacher only)

### Questions
- `GET /api/sessions/:sessionId/questions` - Get session questions
- `POST /api/sessions/:sessionId/questions` - Add question (Teacher only)
- `PUT /api/questions/:id` - Update question (Teacher only)
- `DELETE /api/questions/:id` - Delete question (Teacher only)

### Enrollments
- `GET /api/enrollments` - Get user enrollments (Student only)
- `POST /api/enrollments` - Enroll in course (Student only)
- `PUT /api/enrollments/:id/progress` - Update progress (Student only)

### Admin
- `GET /api/admin/stats` - Get platform statistics (Admin only)
- `GET /api/admin/users` - Manage users (Admin only)
- `GET /api/admin/courses` - Manage courses (Admin only)

## File Upload

The API supports file uploads for:
- Course thumbnails (images)
- Session videos (videos)
- Session PDFs (PDFs)

Files are stored in the `uploads/` directory with subdirectories for each type.

## Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `PORT` | Server port | 3000 |
| `MONGO_URI` | MongoDB connection string | mongodb://localhost:27017/courses_platform |
| `JWT_SECRET` | JWT secret key | Required |
| `JWT_EXPIRE` | JWT expiration time | 7d |

## Project Structure

```
src/
├── app.js                 # Main application setup
├── main.js                # Server entry point
├── common/
│   ├── middleware/        # Custom middleware
│   └── utils/             # Utility functions
├── database/
│   └── connecion.js       # Database connection
├── module/
│   ├── auth/              # Authentication module
│   ├── users/             # User management
│   ├── courses/           # Course management
│   ├── sessions/          # Session management
│   ├── questions/         # Question bank
│   ├── enrollments/       # Enrollment system
│   ├── transactions/      # Payment transactions
│   └── admin/             # Admin panel
└── uploads/               # File uploads directory
```

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is licensed under the ISC License.