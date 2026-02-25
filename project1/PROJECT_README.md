# Student Portfolio Management Platform

A comprehensive web application for tracking and managing student projects and portfolios with role-based access for Students, Faculty, and Administrators.

## 🚀 Features

### For Students
- **Project Management**: Create, upload, and manage multiple projects
- **Portfolio Display**: Showcase completed projects with descriptions and media
- **Progress Tracking**: Track project milestones and completion status
- **Visual Dashboard**: Monitor project statistics and progress metrics

### For Faculty
- **Submission Review**: View and review student project submissions
- **Feedback System**: Provide detailed feedback on student work
- **Student Monitoring**: Track individual student progress and portfolios
- **Progress Overview**: View aggregated progress across all students

### For Administrators
- **User Management**: Add, edit, and manage users (Students, Faculty, Admin)
- **System Overview**: Dashboard with platform-wide statistics
- **Project Oversight**: View all projects across the platform
- **Settings Management**: Configure platform settings and preferences

## 🎨 Design Features

- **Professional UI**: Modern, clean interface with gradient accents
- **Responsive Design**: Fully responsive layout that works on all devices
- **Smooth Animations**: Elegant transitions and hover effects
- **Accessible**: Keyboard navigation and screen reader friendly
- **Color-Coded**: Status badges and role indicators for easy identification

## 🛠️ Technology Stack

- **Frontend Framework**: React 19.2.0
- **Build Tool**: Vite 7.3.1
- **Routing**: React Router DOM 7.13.1
- **Styling**: Pure CSS with CSS Variables
- **Icons**: Custom SVG icons

## 📦 Installation

1. Clone the repository
2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5174`

## 🔐 Login Credentials

The application uses mock authentication. You can log in with any email and password, just select your role:

- **Student**: Access student dashboard with project management
- **Faculty**: Access faculty dashboard for reviewing submissions
- **Admin**: Access admin dashboard for user and platform management

### Example Login
- Email: `any@email.com`
- Password: `any password`
- Role: Select from dropdown (Student/Faculty/Admin)

## 📱 User Interface

### Student Dashboard
- **My Projects**: Grid view of all projects with progress bars
- **Milestones**: Track and check off project milestones
- **Portfolio**: View statistics and showcase completed work

### Faculty Dashboard
- **Submissions**: List of student project submissions
- **Students**: Grid view of all students with their statistics
- **Progress Overview**: Track progress of all students

### Admin Dashboard
- **Overview**: Platform statistics and recent activity
- **User Management**: Add/edit/delete users with data table
- **All Projects**: Comprehensive view of all projects
- **Settings**: Platform configuration options

## 🎨 Color Scheme

- **Primary**: Indigo (#4f46e5)
- **Success**: Green (#10b981)
- **Warning**: Amber (#f59e0b)
- **Danger**: Red (#ef4444)
- **Info**: Blue (#3b82f6)

## 📐 Project Structure

```
src/
├── components/
│   ├── Login.jsx              # Authentication component
│   ├── StudentDashboard.jsx   # Student interface
│   ├── FacultyDashboard.jsx   # Faculty interface
│   └── AdminDashboard.jsx     # Admin interface
├── App.jsx                    # Main app with routing
├── main.jsx                   # App entry point
└── index.css                  # All styles (2000+ lines)
```

## 🔄 Future Enhancements

- Backend API integration
- Real authentication system
- File upload functionality
- Email notifications
- Advanced analytics
- Export portfolio as PDF
- Collaborative features
- Real-time updates

## 📝 Notes

- All CSS is consolidated in `index.css` as requested
- Mock data is used for demonstration purposes
- The application is fully functional on the frontend
- No backend or database integration (frontend only)

## 🤝 Contributing

This is a student project management platform designed for educational institutions. Feel free to extend and customize based on your needs.

## 📄 License

MIT License - Feel free to use this project for educational purposes.

---

**Built with ❤️ using React + Vite**
