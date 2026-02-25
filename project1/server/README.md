# Student Portfolio Platform - Backend Server

## Setup Instructions

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or cloud)
- npm or yarn

### Installation

1. **Navigate to the server directory:**
```bash
cd server
```

2. **Install dependencies:**
```bash
npm install
```

3. **Create environment file:**
```bash
cp .env.example .env
```

4. **Configure MongoDB:**
   - **Local MongoDB:** Ensure MongoDB is running on your system
   - **MongoDB Atlas:** 
     - Create a free account at https://www.mongodb.com/cloud/atlas
     - Create a cluster and copy the connection string
     - Update `MONGODB_URI` in `.env`

5. **Update environment variables in `.env`:**
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/student-portal
JWT_SECRET=your-secret-key
CORS_ORIGIN=http://localhost:5173
```

### Running the Server

**Development mode (with auto-reload):**
```bash
npm run dev
```

**Production mode:**
```bash
npm start
```

The server will run on `http://localhost:5000`

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `POST /api/auth/verify` - Verify authentication token

### Users
- `GET /api/users` - Get all users
- `GET /api/users/:id` - Get user by ID
- `PUT /api/users/:id` - Update user
- `DELETE /api/users/:id` - Delete user
- `GET /api/users/role/student` - Get all students
- `GET /api/users/role/faculty` - Get all faculty

### Projects
- `POST /api/projects` - Create project
- `GET /api/projects` - Get all projects
- `GET /api/projects/:id` - Get project by ID
- `GET /api/projects/student/:studentId` - Get projects by student
- `PUT /api/projects/:id` - Update project
- `POST /api/projects/:id/upload` - Upload files
- `PUT /api/projects/:id/grade` - Grade project
- `DELETE /api/projects/:id` - Delete project
- `GET /api/projects/status/graded` - Get graded projects
- `GET /api/projects/status/pending` - Get pending projects

## Database Schema

### User Collection
```javascript
{
  name: String,
  email: String (unique),
  password: String (hashed),
  role: String (enum: ['student', 'faculty', 'admin']),
  status: String (enum: ['Active', 'Inactive']),
  createdDate: Date,
  projects: Number
}
```

### Project Collection
```javascript
{
  title: String,
  description: String,
  studentId: ObjectId (ref: User),
  studentName: String,
  category: String,
  startDate: Date,
  status: String (enum: ['In Progress', 'Completed', 'Pending Review', 'Graded']),
  progress: Number (0-100),
  technologies: String,
  githubLink: String,
  liveLink: String,
  files: Array,
  grade: String,
  feedback: String,
  createdDate: Date,
  updatedDate: Date
}
```

## Notes

- Currently, the frontend uses localStorage for data persistence
- To enable backend integration, update the API endpoints in the frontend to call these endpoints
- File uploads are handled as file metadata (actual file storage would require a service like AWS S3)
- Authentication uses JWT tokens with 7-day expiration
- Passwords are hashed using bcryptjs before storage

## Troubleshooting

**MongoDB Connection Error:**
- Ensure MongoDB is running
- Check connection string in `.env`
- For Atlas, whitelist your IP address

**Port Already in Use:**
- Change `PORT` in `.env`
- Or kill the process using the port: `npx kill-port 5000`

**Module not found errors:**
- Delete `node_modules` and run `npm install` again
- Ensure you're using Node v14+
