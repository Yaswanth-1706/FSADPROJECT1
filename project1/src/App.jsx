import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import Login from './components/Login';
import Register from './components/Register';
import StudentDashboard from './components/StudentDashboard';
import FacultyDashboard from './components/FacultyDashboard';
import AdminDashboard from './components/AdminDashboard';

function App() {
  const [user, setUser] = useState(null);
  const [isRegistering, setIsRegistering] = useState(false);
  const [registeredUsers, setRegisteredUsers] = useState([]);
  const [allProjects, setAllProjects] = useState([]);

  // Load data from localStorage on mount
  useEffect(() => {
    const savedUsers = localStorage.getItem('registeredUsers');
    const savedProjects = localStorage.getItem('allProjects');
    
    if (savedUsers) {
      setRegisteredUsers(JSON.parse(savedUsers));
    }
    if (savedProjects) {
      setAllProjects(JSON.parse(savedProjects));
    }
  }, []);

  // Save users to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('registeredUsers', JSON.stringify(registeredUsers));
  }, [registeredUsers]);

  // Save projects to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('allProjects', JSON.stringify(allProjects));
  }, [allProjects]);

  const handleLogin = (userData) => {
    setUser(userData);
  };

  const handleRegister = (formData) => {
    const newUser = {
      id: Date.now(),
      name: formData.name,
      email: formData.email,
      password: formData.password,
      role: formData.role,
      status: 'Active',
      projects: 0,
      createdDate: new Date().toISOString()
    };
    
    setRegisteredUsers([...registeredUsers, newUser]);
    
    // Auto-login after registration
    setUser({
      id: newUser.id,
      name: newUser.name,
      email: newUser.email,
      role: newUser.role
    });
    
    setIsRegistering(false);
  };

  const handleLogout = () => {
    setUser(null);
    setIsRegistering(false);
  };

  return (
    <Router>
      <div className="app">
        <Routes>
          <Route 
            path="/" 
            element={!user ? (
              isRegistering ? (
                <Register 
                  onRegister={handleRegister}
                  onSwitchToLogin={() => setIsRegistering(false)}
                />
              ) : (
                <Login 
                  onLogin={handleLogin}
                  onSwitchToRegister={() => setIsRegistering(true)}
                  registeredUsers={registeredUsers}
                />
              )
            ) : (
              <Navigate to={`/${user.role}`} />
            )} 
          />
          <Route 
            path="/student" 
            element={user && user.role === 'student' ? (
              <StudentDashboard 
                user={user} 
                onLogout={handleLogout}
                allProjects={allProjects}
                setAllProjects={setAllProjects}
              /> 
            ) : (
              <Navigate to="/" />
            )} 
          />
          <Route 
            path="/faculty" 
            element={user && user.role === 'faculty' ? (
              <FacultyDashboard 
                user={user} 
                onLogout={handleLogout}
                allProjects={allProjects}
                setAllProjects={setAllProjects}
                registeredUsers={registeredUsers}
              /> 
            ) : (
              <Navigate to="/" />
            )} 
          />
          <Route 
            path="/admin" 
            element={user && user.role === 'admin' ? (
              <AdminDashboard 
                user={user} 
                onLogout={handleLogout}
                registeredUsers={registeredUsers}
                setRegisteredUsers={setRegisteredUsers}
                allProjects={allProjects}
              /> 
            ) : (
              <Navigate to="/" />
            )} 
          />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
