# Quick Start Guide

## 🎯 Getting Started

Your Student Portfolio Platform is now running at: **http://localhost:5174/**

## 🔑 How to Login

1. Open http://localhost:5174/ in your browser
2. Enter any email (e.g., `student@example.com`)
3. Enter any password (e.g., `password123`)
4. **Select your role** from the dropdown:
   - **Student** - To manage projects and portfolio
   - **Faculty** - To review student work and provide feedback
   - **Admin** - To manage users and platform settings

> Note: This is a demo application with mock authentication. Any credentials will work!

## 📚 Features by Role

### 🎓 Student Features
After logging in as a Student, you can:

1. **View My Projects**
   - See all your projects in a grid layout
   - View progress percentages
   - Check project status (In Progress, Completed)

2. **Add New Project**
   - Click "+ Add New Project" button
   - Fill in project details (Title, Description, Category, Start Date)
   - Submit to add to your portfolio

3. **Track Milestones**
   - Navigate to "Milestones" tab
   - Check off completed milestones
   - Track project deadlines

4. **View Portfolio**
   - See overall statistics
   - View featured completed projects
   - Export portfolio (coming soon)

### 👨‍🏫 Faculty Features
After logging in as Faculty, you can:

1. **Review Submissions**
   - View all student project submissions
   - See pending reviews vs reviewed items
   - Filter by status

2. **Provide Feedback**
   - Click "Provide Feedback" on any submission
   - Write detailed feedback
   - Submit to send to student

3. **Monitor Students**
   - View all students in a grid
   - See each student's project count
   - Check average progress

4. **Progress Overview**
   - Track all students' project progress
   - View progress bars for each project
   - Identify students who need help

### 👨‍💼 Admin Features
After logging in as Admin, you can:

1. **Dashboard Overview**
   - View total students, faculty, and projects
   - See recent activity
   - Monitor platform statistics

2. **User Management**
   - Add new users (Students, Faculty, Admins)
   - Edit user information
   - Activate/deactivate accounts
   - Delete users

3. **View All Projects**
   - See every project in the system
   - Filter and search projects
   - Monitor project statuses

4. **Platform Settings**
   - Configure general settings
   - Manage notification preferences
   - Adjust platform parameters

## 🎨 UI Components

### Navigation
- **Sidebar**: Click any menu item to switch views
- **Header**: Shows your profile and logout button
- **Search**: Use search bars to filter content

### Cards & Lists
- **Hover Effects**: Cards lift slightly when you hover
- **Progress Bars**: Animated gradient bars show completion
- **Badges**: Color-coded status indicators
  - Green = Completed/Active
  - Yellow/Orange = In Progress
  - Blue = Pending Review
  - Gray = Inactive

### Modals
- **Add Project**: Form modal for creating new projects
- **Feedback**: Form modal for providing feedback
- **Add User**: Form modal for creating new users

## 💡 Tips

1. **Try All Roles**: Log out and log back in with different roles to see all features
2. **Responsive Design**: Resize your browser or use mobile view - it works everywhere!
3. **Interactive Elements**: Click on projects, students, and submissions to explore
4. **Smooth Animations**: Notice the smooth transitions and hover effects

## 🐛 Troubleshooting

If you encounter any issues:

1. **Refresh the browser**: Press F5 or Ctrl+R
2. **Check the console**: Press F12 to open developer tools
3. **Restart dev server**: Stop (Ctrl+C) and run `npm run dev` again

## 📱 Responsive Breakpoints

- **Desktop**: > 1024px (Full sidebar, multi-column grids)
- **Tablet**: 768px - 1024px (Horizontal sidebar, 2-column grids)
- **Mobile**: < 768px (Stacked layout, single column)

## 🎉 Enjoy!

Explore all the features and see how the platform can help manage student projects and portfolios effectively!

---

**Need Help?** Check the PROJECT_README.md for more detailed information.
