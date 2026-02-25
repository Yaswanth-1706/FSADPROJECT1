import { useState, useEffect } from 'react';

const AdminDashboard = ({ user, onLogout, registeredUsers, setRegisteredUsers, allProjects }) => {
  const [activeTab, setActiveTab] = useState('overview');
  
  const defaultUsers = [
    { id: 1, name: 'Alice Johnson', email: 'alice@student.edu', role: 'student', status: 'Active', projects: 3, createdDate: '2026-01-15' },
    { id: 2, name: 'Bob Smith', email: 'bob@student.edu', role: 'student', status: 'Active', projects: 2, createdDate: '2026-01-20' },
    { id: 3, name: 'Carol Davis', email: 'carol@student.edu', role: 'student', status: 'Active', projects: 4, createdDate: '2026-01-10' },
    { id: 4, name: 'Dr. Emma Wilson', email: 'emma@faculty.edu', role: 'faculty', status: 'Active', projects: 0, createdDate: '2025-12-01' },
    { id: 5, name: 'Prof. James Brown', email: 'james@faculty.edu', role: 'faculty', status: 'Active', projects: 0, createdDate: '2025-12-05' }
  ];

  // Combine default users with registered users (avoiding duplicates by email)
  const [users, setUsers] = useState([]);

  useEffect(() => {
    const allUsers = [...defaultUsers];
    
    registeredUsers.forEach(regUser => {
      const exists = allUsers.some(u => u.email === regUser.email);
      if (!exists) {
        allUsers.push({
          ...regUser,
          projects: 0,
          status: 'Active'
        });
      }
    });

    setUsers(allUsers);
  }, [registeredUsers]);

  const [projects] = useState(allProjects && allProjects.length > 0 ? allProjects : [
    { id: 1, title: 'E-Commerce Website', student: 'Alice Johnson', status: 'In Progress', submitted: '2026-02-20', files: [] },
    { id: 2, title: 'Machine Learning Model', student: 'Bob Smith', status: 'Completed', submitted: '2026-02-22', files: [] },
    { id: 3, title: 'Mobile App Design', student: 'Carol Davis', status: 'In Progress', submitted: '2026-02-23', files: [] },
    { id: 4, title: 'Database System', student: 'David Wilson', status: 'Completed', submitted: '2026-02-24', files: [] },
    { id: 5, title: 'AI Chatbot', student: 'Alice Johnson', status: 'In Progress', submitted: '2026-02-25', files: [] }
  ]);

  const [showAddUser, setShowAddUser] = useState(false);
  const [newUser, setNewUser] = useState({
    name: '',
    email: '',
    role: 'student'
  });

  const handleAddUser = (e) => {
    e.preventDefault();
    const userToAdd = {
      id: users.length + 1,
      ...newUser,
      status: 'Active',
      projects: 0
    };
    setUsers([...users, userToAdd]);
    setNewUser({ name: '', email: '', role: 'student' });
    setShowAddUser(false);
  };

  const handleDeleteUser = (userId) => {
    if (window.confirm('Are you sure you want to delete this user?')) {
      setUsers(users.filter(u => u.id !== userId));
      // Also delete from registered users if it exists
      setRegisteredUsers(registeredUsers.filter(u => u.id !== userId));
    }
  };

  const handleToggleUserStatus = (userId) => {
    setUsers(users.map(u =>
      u.id === userId ? { ...u, status: u.status === 'Active' ? 'Inactive' : 'Active' } : u
    ));
  };

  const totalStudents = users.filter(u => u.role === 'student').length;
  const totalFaculty = users.filter(u => u.role === 'faculty').length;
  const totalProjects = projects.length;
  const completedProjects = projects.filter(p => p.status === 'Completed').length;

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <div className="header-content">
          <div className="header-left">
            <div className="logo-small">
              <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 2L2 7L12 12L22 7L12 2Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M2 17L12 22L22 17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M2 12L12 17L22 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <h2>Admin Dashboard</h2>
          </div>
          <div className="header-right">
            <div className="user-info">
              <div className="user-avatar">{user.name.charAt(0).toUpperCase()}</div>
              <div className="user-details">
                <span className="user-name">{user.name}</span>
                <span className="user-role">Administrator</span>
              </div>
            </div>
            <button onClick={onLogout} className="btn btn-secondary">Logout</button>
          </div>
        </div>
      </header>

      <div className="dashboard-container">
        <aside className="sidebar">
          <nav className="sidebar-nav">
            <button 
              className={activeTab === 'overview' ? 'nav-item active' : 'nav-item'}
              onClick={() => setActiveTab('overview')}
            >
              <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="3" y="3" width="7" height="7" rx="1" stroke="currentColor" strokeWidth="2"/>
                <rect x="14" y="3" width="7" height="7" rx="1" stroke="currentColor" strokeWidth="2"/>
                <rect x="3" y="14" width="7" height="7" rx="1" stroke="currentColor" strokeWidth="2"/>
                <rect x="14" y="14" width="7" height="7" rx="1" stroke="currentColor" strokeWidth="2"/>
              </svg>
              Overview
            </button>
            <button 
              className={activeTab === 'users' ? 'nav-item active' : 'nav-item'}
              onClick={() => setActiveTab('users')}
            >
              <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M17 21V19C17 17.9391 16.5786 16.9217 15.8284 16.1716C15.0783 15.4214 14.0609 15 13 15H5C3.93913 15 2.92172 15.4214 2.17157 16.1716C1.42143 16.9217 1 17.9391 1 19V21" stroke="currentColor" strokeWidth="2"/>
                <circle cx="9" cy="7" r="4" stroke="currentColor" strokeWidth="2"/>
                <path d="M23 21V19C22.9993 18.1137 22.7044 17.2528 22.1614 16.5523C21.6184 15.8519 20.8581 15.3516 20 15.13" stroke="currentColor" strokeWidth="2"/>
                <path d="M16 3.13C16.8604 3.35031 17.623 3.85071 18.1676 4.55232C18.7122 5.25392 19.0078 6.11683 19.0078 7.005C19.0078 7.89318 18.7122 8.75608 18.1676 9.45769C17.623 10.1593 16.8604 10.6597 16 10.88" stroke="currentColor" strokeWidth="2"/>
              </svg>
              User Management
            </button>
            <button 
              className={activeTab === 'projects' ? 'nav-item active' : 'nav-item'}
              onClick={() => setActiveTab('projects')}
            >
              <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M9 12H15M9 16H15M17 21H7C5.89543 21 5 20.1046 5 19V5C5 3.89543 5.89543 3 7 3H12.5858C12.851 3 13.1054 3.10536 13.2929 3.29289L18.7071 8.70711C18.8946 8.89464 19 9.149 19 9.41421V19C19 20.1046 18.1046 21 17 21Z" stroke="currentColor" strokeWidth="2"/>
              </svg>
              All Projects
            </button>
            <button 
              className={activeTab === 'settings' ? 'nav-item active' : 'nav-item'}
              onClick={() => setActiveTab('settings')}
            >
              <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="2"/>
                <path d="M12 1V3M12 21V23M4.22 4.22L5.64 5.64M18.36 18.36L19.78 19.78M1 12H3M21 12H23M4.22 19.78L5.64 18.36M18.36 5.64L19.78 4.22" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
              </svg>
              Settings
            </button>
          </nav>
        </aside>

        <main className="main-content">
          {activeTab === 'overview' && (
            <div className="content-section">
              <div className="section-header">
                <h3>Platform Overview</h3>
              </div>

              <div className="stats-grid">
                <div className="stat-card primary">
                  <div className="stat-icon">
                    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M17 21V19C17 17.9391 16.5786 16.9217 15.8284 16.1716C15.0783 15.4214 14.0609 15 13 15H5C3.93913 15 2.92172 15.4214 2.17157 16.1716C1.42143 16.9217 1 17.9391 1 19V21" stroke="currentColor" strokeWidth="2"/>
                      <circle cx="9" cy="7" r="4" stroke="currentColor" strokeWidth="2"/>
                    </svg>
                  </div>
                  <div className="stat-content">
                    <div className="stat-value">{totalStudents}</div>
                    <div className="stat-label">Total Students</div>
                  </div>
                </div>

                <div className="stat-card success">
                  <div className="stat-icon">
                    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M17 21V19C17 17.9391 16.5786 16.9217 15.8284 16.1716C15.0783 15.4214 14.0609 15 13 15H5C3.93913 15 2.92172 15.4214 2.17157 16.1716C1.42143 16.9217 1 17.9391 1 19V21" stroke="currentColor" strokeWidth="2"/>
                      <circle cx="9" cy="7" r="4" stroke="currentColor" strokeWidth="2"/>
                      <path d="M23 21V19C22.9993 18.1137 22.7044 17.2528 22.1614 16.5523C21.6184 15.8519 20.8581 15.3516 20 15.13" stroke="currentColor" strokeWidth="2"/>
                    </svg>
                  </div>
                  <div className="stat-content">
                    <div className="stat-value">{totalFaculty}</div>
                    <div className="stat-label">Faculty Members</div>
                  </div>
                </div>

                <div className="stat-card warning">
                  <div className="stat-icon">
                    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <rect x="3" y="3" width="7" height="7" rx="1" stroke="currentColor" strokeWidth="2"/>
                      <rect x="14" y="3" width="7" height="7" rx="1" stroke="currentColor" strokeWidth="2"/>
                      <rect x="3" y="14" width="7" height="7" rx="1" stroke="currentColor" strokeWidth="2"/>
                      <rect x="14" y="14" width="7" height="7" rx="1" stroke="currentColor" strokeWidth="2"/>
                    </svg>
                  </div>
                  <div className="stat-content">
                    <div className="stat-value">{totalProjects}</div>
                    <div className="stat-label">Total Projects</div>
                  </div>
                </div>

                <div className="stat-card info">
                  <div className="stat-icon">
                    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M22 11.08V12C21.9988 14.1564 21.3005 16.2547 20.0093 17.9818C18.7182 19.7088 16.9033 20.9725 14.8354 21.5839C12.7674 22.1953 10.5573 22.1219 8.53447 21.3746C6.51168 20.6273 4.78465 19.2461 3.61096 17.4371C2.43727 15.628 1.87979 13.4881 2.02168 11.3363C2.16356 9.18455 2.99721 7.13631 4.39828 5.49706C5.79935 3.85781 7.69279 2.71537 9.79619 2.24013C11.8996 1.7649 14.1003 1.98232 16.07 2.85999" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                      <path d="M22 4L12 14.01L9 11.01" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                  <div className="stat-content">
                    <div className="stat-value">{completedProjects}</div>
                    <div className="stat-label">Completed</div>
                  </div>
                </div>
              </div>

              <div className="overview-grid">
                <div className="overview-card">
                  <h4>Recent Projects</h4>
                  <div className="recent-list">
                    {projects.slice(0, 5).map(project => (
                      <div key={project.id} className="recent-item">
                        <div className="recent-info">
                          <span className="recent-title">{project.title}</span>
                          <span className="recent-meta">{project.student}</span>
                        </div>
                        <span className={`status-badge ${project.status.toLowerCase().replace(' ', '-')}`}>
                          {project.status}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="overview-card">
                  <h4>Recent Users</h4>
                  <div className="recent-list">
                    {users.slice(-5).map(u => (
                      <div key={u.id} className="recent-item">
                        <div className="recent-info">
                          <div className="user-avatar-inline">
                            <div className="user-avatar small">{u.name.charAt(0)}</div>
                            <div>
                              <span className="recent-title">{u.name}</span>
                              <span className="recent-meta">{u.email}</span>
                            </div>
                          </div>
                        </div>
                        <span className="role-badge">{u.role}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'users' && (
            <div className="content-section">
              <div className="section-header">
                <h3>User Management</h3>
                <button onClick={() => setShowAddUser(true)} className="btn btn-primary">
                  + Add New User
                </button>
              </div>

              {showAddUser && (
                <div className="modal-overlay">
                  <div className="modal">
                    <div className="modal-header">
                      <h4>Add New User</h4>
                      <button onClick={() => setShowAddUser(false)} className="close-btn">&times;</button>
                    </div>
                    <form onSubmit={handleAddUser} className="modal-form">
                      <div className="form-group">
                        <label>Full Name</label>
                        <input
                          type="text"
                          value={newUser.name}
                          onChange={(e) => setNewUser({...newUser, name: e.target.value})}
                          placeholder="Enter full name"
                          required
                        />
                      </div>
                      <div className="form-group">
                        <label>Email Address</label>
                        <input
                          type="email"
                          value={newUser.email}
                          onChange={(e) => setNewUser({...newUser, email: e.target.value})}
                          placeholder="Enter email address"
                          required
                        />
                      </div>
                      <div className="form-group">
                        <label>Role</label>
                        <select
                          value={newUser.role}
                          onChange={(e) => setNewUser({...newUser, role: e.target.value})}
                        >
                          <option value="student">Student</option>
                          <option value="faculty">Faculty</option>
                          <option value="admin">Admin</option>
                        </select>
                      </div>
                      <div className="modal-actions">
                        <button type="button" onClick={() => setShowAddUser(false)} className="btn btn-secondary">
                          Cancel
                        </button>
                        <button type="submit" className="btn btn-primary">
                          Add User
                        </button>
                      </div>
                    </form>
                  </div>
                </div>
              )}

              <div className="table-container">
                <table className="data-table">
                  <thead>
                    <tr>
                      <th>User</th>
                      <th>Email</th>
                      <th>Role</th>
                      <th>Status</th>
                      <th>Projects</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {users.map(u => (
                      <tr key={u.id}>
                        <td>
                          <div className="user-cell">
                            <div className="user-avatar small">{u.name.charAt(0)}</div>
                            <span>{u.name}</span>
                          </div>
                        </td>
                        <td>{u.email}</td>
                        <td><span className="role-badge">{u.role}</span></td>
                        <td>
                          <span className={`status-badge ${u.status.toLowerCase()}`}>
                            {u.status}
                          </span>
                        </td>
                        <td>{u.projects}</td>
                        <td>
                          <div className="action-buttons">
                            <button 
                              className="btn-icon"
                              onClick={() => handleToggleUserStatus(u.id)}
                              title={u.status === 'Active' ? 'Deactivate' : 'Activate'}
                            >
                              <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M11 4H4C2.89543 4 2 4.89543 2 6V20C2 21.1046 2.89543 22 4 22H18C19.1046 22 20 21.1046 20 20V13" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                                <path d="M18.5 2.5C19.3284 1.67157 20.6716 1.67157 21.5 2.5C22.3284 3.32843 22.3284 4.67157 21.5 5.5L12 15L8 16L9 12L18.5 2.5Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                              </svg>
                            </button>
                            <button 
                              className="btn-icon danger"
                              onClick={() => handleDeleteUser(u.id)}
                              title="Delete"
                            >
                              <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M3 6H5H21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                                <path d="M8 6V4C8 3.46957 8.21071 2.96086 8.58579 2.58579C8.96086 2.21071 9.46957 2 10 2H14C14.5304 2 15.0391 2.21071 15.4142 2.58579C15.7893 2.96086 16 3.46957 16 4V6M19 6V20C19 20.5304 18.7893 21.0391 18.4142 21.4142C18.0391 21.7893 17.5304 22 17 22H7C6.46957 22 5.96086 21.7893 5.58579 21.4142C5.21071 21.0391 5 20.5304 5 20V6H19Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                              </svg>
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'projects' && (
            <div className="content-section">
              <div className="section-header">
                <h3>All Projects</h3>
                <input type="search" placeholder="Search projects..." className="search-input" />
              </div>
              <div className="table-container">
                <table className="data-table">
                  <thead>
                    <tr>
                      <th>Project Title</th>
                      <th>Student</th>
                      <th>Status</th>
                      <th>Submitted</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {projects.map(project => (
                      <tr key={project.id}>
                        <td><strong>{project.title}</strong></td>
                        <td>{project.student}</td>
                        <td>
                          <span className={`status-badge ${project.status.toLowerCase().replace(' ', '-')}`}>
                            {project.status}
                          </span>
                        </td>
                        <td>{new Date(project.submitted).toLocaleDateString()}</td>
                        <td>
                          <button className="btn btn-small btn-primary">View Details</button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'settings' && (
            <div className="content-section">
              <div className="section-header">
                <h3>Platform Settings</h3>
              </div>
              <div className="settings-grid">
                <div className="settings-card">
                  <h4>General Settings</h4>
                  <div className="setting-item">
                    <label>Platform Name</label>
                    <input type="text" defaultValue="Student Portfolio Platform" />
                  </div>
                  <div className="setting-item">
                    <label>Time Zone</label>
                    <select>
                      <option>UTC-05:00 (Eastern Time)</option>
                      <option>UTC-06:00 (Central Time)</option>
                      <option>UTC-07:00 (Mountain Time)</option>
                      <option>UTC-08:00 (Pacific Time)</option>
                    </select>
                  </div>
                  <button className="btn btn-primary">Save Changes</button>
                </div>
                <div className="settings-card">
                  <h4>Notification Settings</h4>
                  <div className="setting-item checkbox">
                    <input type="checkbox" id="emailNotif" defaultChecked />
                    <label htmlFor="emailNotif">Email Notifications</label>
                  </div>
                  <div className="setting-item checkbox">
                    <input type="checkbox" id="projectNotif" defaultChecked />
                    <label htmlFor="projectNotif">Project Updates</label>
                  </div>
                  <div className="setting-item checkbox">
                    <input type="checkbox" id="userNotif" />
                    <label htmlFor="userNotif">New User Registration</label>
                  </div>
                  <button className="btn btn-primary">Save Changes</button>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default AdminDashboard;
