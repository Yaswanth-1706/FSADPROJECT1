# Quick Start Guide - Student Portfolio Platform

## 🚀 Quick Setup (5 minutes)

### Option 1: Frontend Only (Recommended for Testing)

```bash
# 1. Navigate to project directory
cd Project1/project1

# 2. Install dependencies
npm install

# 3. Start development server
npm run dev

# 4. Open in browser
# http://localhost:5173
```

**That's it!** The app is fully functional with localStorage.

---

## 🎯 Testing the Application

### Test Account (Demo Mode)
- **Email:** Any email (e.g., `test@example.com`)
- **Password:** Any password (e.g., `password123`)
- **Role:** Select Student, Faculty, or Admin
- Click "Sign In"

### Create New Account
- Click "Register here" on login page
- Fill in name, email, password, select role
- Click "Create Account"
- You'll be auto-logged in with your new account

---

## 📋 Testing Each Role

### Student
1. Login as student
2. Go to "My Projects" tab
3. Click "+ Add New Project"
4. Fill project details and upload files
5. View uploaded files (with download/view options)
6. Check Achievements and Activity tabs

### Faculty
1. Login as faculty
2. See "Submissions" with all student projects
3. Click "Grade & Feedback" on any project
4. View student files
5. Assign grade (A+ to F)
6. Add feedback
7. Click "Submit Grade & Feedback"

### Admin
1. Login as admin
2. Go to "User Management"
3. See all registered users
4. Add, edit, or delete users
5. Go to "All Projects" to see global projects

---

## ✅ Features to Try

### ✨ Registration System
- [ ] Register with new account
- [ ] Check Admin Dashboard - new user appears immediately
- [ ] Login with newly created account

### 📁 File Management
- [ ] Upload files when creating a project
- [ ] View uploaded files in project card
- [ ] Download files (shows alert)
- [ ] View file details (shows alert)

### 📊 Grading System (Faculty)
- [ ] Open student submission
- [ ] Click "Grade & Feedback"
- [ ] Select a grade (A+, A, B+, etc.)
- [ ] Write feedback
- [ ] Submit grade
- [ ] See grade badge appear on submission

### 👥 User Management (Admin)
- [ ] View all users
- [ ] See newly registered users in list
- [ ] Toggle user status
- [ ] Delete users
- [ ] Add new users manually

---

## 🎨 What You'll See

### Login/Register Page
- Animated decorative elements
- Feature badges showing platform capabilities
- Smooth transition between login and register
- Input validation with error messages

### Student Dashboard
- My Projects with file upload
- Milestones tracking
- Achievements with badges
- Activity timeline
- Portfolio overview

### Faculty Dashboard
- All student submissions
- File download/view options
- Grade assignment modal
- Pending/Graded statistics
- Feedback management

### Admin Dashboard
- Complete user list (including newly registered)
- User statistics
- All projects overview
- User management tools
- Platform settings

---

## 🔧 Backend Setup (Optional)

If you want to use MongoDB and Express backend:

```bash
# Terminal 1 - Frontend
cd Project1/project1
npm run dev

# Terminal 2 - Backend
cd Project1/project1/server
npm install
cp .env.example .env
# Edit .env with MongoDB connection string
npm run dev
```

Backend API runs on `http://localhost:5000`

---

## 📝 Project Details to Use When Testing

**Example Project 1:**
- Title: E-Commerce Website
- Description: Full-stack e-commerce with payment
- Category: Web Development
- Start Date: 2026-02-01
- Technologies: React, Node.js, MongoDB
- GitHub: https://github.com/example/ecommerce
- Live Demo: https://ecommerce-demo.com

**Example Project 2:**
- Title: AI Chatbot
- Description: ML-powered conversational AI
- Category: AI/ML
- Start Date: 2026-02-15
- Technologies: Python, TensorFlow, Flask
- GitHub: https://github.com/example/ai-chatbot
- Live Demo: https://ai-chat-demo.com

---

## 🎓 Learning Outcomes

After using this platform, you'll understand:
- ✅ User authentication flows
- ✅ Role-based access control
- ✅ File management systems
- ✅ Grade/feedback workflows
- ✅ Data persistence with localStorage
- ✅ MongoDB schema design
- ✅ RESTful API endpoints
- ✅ React component architecture

---

## 🐛 Troubleshooting

### Port Already in Use
```bash
# Kill process on port 5173
npx kill-port 5173
```

### Dependencies Not Installing
```bash
# Clear npm cache
npm cache clean --force
rm -rf node_modules
npm install
```

### Files Not Uploading
- Files are stored in memory (localStorage)
- No actual file system needed for testing
- Download/view buttons show alerts

### Backend Connection Issues
- Ensure MongoDB is running
- Check `.env` file has correct MONGODB_URI
- Verify port 5000 is available
- Check browser console for error details

---

## 📞 Support Resources

- **Frontend Issues:** Check src files in project1
- **Backend Issues:** Check server/README.md
- **Database Issues:** Verify MongoDB connection
- **Feature Questions:** See FEATURES.md for complete documentation

---

## ⏭️ Next Steps

1. **Explore the UI** - Click around and familiarize yourself
2. **Test All Roles** - Try each role's features
3. **Create Projects** - Upload files and test grading
4. **Backend Integration** - Optional MongoDB setup
5. **Customization** - Modify colors, features as needed

---

**Ready to go!** 🎉 Start the dev server and explore the Student Portfolio Platform.
