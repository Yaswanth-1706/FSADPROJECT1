import { useState, useEffect } from 'react';

const StudentDashboard = ({ user, onLogout, allProjects, setAllProjects }) => {
  const [activeTab, setActiveTab] = useState('projects');
  const [projects, setProjects] = useState([]);
  const [filteredProjects, setFilteredProjects] = useState([]);

  // Initialize projects from allProjects on mount
  useEffect(() => {
    const userProjects = allProjects.filter(p => p.studentId === user.id);
    setProjects(userProjects);
    setFilteredProjects(userProjects);
  }, [allProjects, user.id]);
  
  const [milestones, setMilestones] = useState([
    { id: 1, projectId: 1, title: 'Setup Backend', completed: true, date: '2026-01-20' },
    { id: 2, projectId: 1, title: 'Create Database Schema', completed: true, date: '2026-01-25' },
    { id: 3, projectId: 1, title: 'Implement Auth System', completed: true, date: '2026-02-05' },
    { id: 4, projectId: 1, title: 'Build Product Catalog', completed: false, date: '2026-02-28' },
    { id: 5, projectId: 1, title: 'Payment Integration', completed: false, date: '2026-03-15' }
  ]);

  const [showAddProject, setShowAddProject] = useState(false);
  const [newProject, setNewProject] = useState({
    title: '',
    description: '',
    category: 'Web Development',
    startDate: '',
    files: [],
    technologies: '',
    githubLink: '',
    liveLink: ''
  });
  const [uploadedFiles, setUploadedFiles] = useState([]);

  const handleAddProject = (e) => {
    e.preventDefault();
    const project = {
      id: Date.now(),
      ...newProject,
      studentId: user.id,
      studentName: user.name,
      status: 'In Progress',
      progress: 0,
      files: uploadedFiles,
      createdDate: new Date().toISOString()
    };
    
    // Add to global projects
    setAllProjects([...allProjects, project]);
    
    // Update local projects
    setProjects([...projects, project]);
    
    // Reset form
    setNewProject({ title: '', description: '', category: 'Web Development', startDate: '', files: [], technologies: '', githubLink: '', liveLink: '' });
    setUploadedFiles([]);
    setShowAddProject(false);
  };

  const handleFileUpload = (e) => {
    const files = Array.from(e.target.files);
    const fileObjects = files.map(file => ({
      name: file.name,
      size: file.size,
      type: file.type
    }));
    setUploadedFiles([...uploadedFiles, ...fileObjects]);
  };

  const removeFile = (index) => {
    setUploadedFiles(uploadedFiles.filter((_, i) => i !== index));
  };

  const downloadFile = (fileName) => {
    // Create a mock download - in real app, this would download actual file
    alert(`Downloading: ${fileName}`);
    // You can replace this with actual file download logic
  };

  const viewFile = (fileName) => {
    // In real app, this would show file preview or open it
    alert(`Viewing: ${fileName}`);
  };

  const toggleMilestone = (milestoneId) => {
    setMilestones(milestones.map(m => 
      m.id === milestoneId ? { ...m, completed: !m.completed } : m
    ));
  };

  const getProjectMilestones = (projectId) => {
    return milestones.filter(m => m.projectId === projectId);
  };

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
            <h2>Student Portfolio</h2>
          </div>
          <div className="header-right">
            <div className="user-info">
              <div className="user-avatar">{user.name.charAt(0).toUpperCase()}</div>
              <div className="user-details">
                <span className="user-name">{user.name}</span>
                <span className="user-role">Student</span>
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
              className={activeTab === 'projects' ? 'nav-item active' : 'nav-item'}
              onClick={() => setActiveTab('projects')}
            >
              <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="3" y="3" width="7" height="7" rx="1" stroke="currentColor" strokeWidth="2"/>
                <rect x="14" y="3" width="7" height="7" rx="1" stroke="currentColor" strokeWidth="2"/>
                <rect x="3" y="14" width="7" height="7" rx="1" stroke="currentColor" strokeWidth="2"/>
                <rect x="14" y="14" width="7" height="7" rx="1" stroke="currentColor" strokeWidth="2"/>
              </svg>
              My Projects
            </button>
            <button 
              className={activeTab === 'milestones' ? 'nav-item active' : 'nav-item'}
              onClick={() => setActiveTab('milestones')}
            >
              <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2"/>
                <path d="M12 6V12L16 14" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
              </svg>
              Milestones
            </button>
            <button 
              className={activeTab === 'achievements' ? 'nav-item active' : 'nav-item'}
              onClick={() => setActiveTab('achievements')}
            >
              <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 15C15.866 15 19 11.866 19 8C19 4.13401 15.866 1 12 1C8.13401 1 5 4.13401 5 8C5 11.866 8.13401 15 12 15Z" stroke="currentColor" strokeWidth="2"/>
                <path d="M8.21 13.89L7 23L12 20L17 23L15.79 13.88" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              Achievements
            </button>
            <button 
              className={activeTab === 'activity' ? 'nav-item active' : 'nav-item'}
              onClick={() => setActiveTab('activity')}
            >
              <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M22 12H18L15 21L9 3L6 12H2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              Activity
            </button>
            <button 
              className={activeTab === 'portfolio' ? 'nav-item active' : 'nav-item'}
              onClick={() => setActiveTab('portfolio')}
            >
              <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M20 7H4C2.89543 7 2 7.89543 2 9V19C2 20.1046 2.89543 21 4 21H20C21.1046 21 22 20.1046 22 19V9C22 7.89543 21.1046 7 20 7Z" stroke="currentColor" strokeWidth="2"/>
                <path d="M16 21V5C16 3.89543 15.1046 3 14 3H10C8.89543 3 8 3.89543 8 5V21" stroke="currentColor" strokeWidth="2"/>
              </svg>
              Portfolio
            </button>
          </nav>
        </aside>

        <main className="main-content">
          {activeTab === 'projects' && (
            <div className="content-section">
              <div className="section-header">
                <h3>My Projects</h3>
                <button onClick={() => setShowAddProject(true)} className="btn btn-primary">
                  + Add New Project
                </button>
              </div>

              {showAddProject && (
                <div className="modal-overlay">
                  <div className="modal">
                    <div className="modal-header">
                      <h4>Add New Project</h4>
                      <button onClick={() => setShowAddProject(false)} className="close-btn">&times;</button>
                    </div>
                    <form onSubmit={handleAddProject} className="modal-form">
                      <div className="form-group">
                        <label>Project Title</label>
                        <input
                          type="text"
                          value={newProject.title}
                          onChange={(e) => setNewProject({...newProject, title: e.target.value})}
                          placeholder="Enter project title"
                          required
                        />
                      </div>
                      <div className="form-group">
                        <label>Description</label>
                        <textarea
                          value={newProject.description}
                          onChange={(e) => setNewProject({...newProject, description: e.target.value})}
                          placeholder="Describe your project"
                          rows="4"
                          required
                        />
                      </div>
                      <div className="form-row">
                        <div className="form-group">
                          <label>Category</label>
                          <select
                            value={newProject.category}
                            onChange={(e) => setNewProject({...newProject, category: e.target.value})}
                          >
                            <option>Web Development</option>
                            <option>Mobile App</option>
                            <option>Design</option>
                            <option>Data Science</option>
                            <option>AI/ML</option>
                            <option>Other</option>
                          </select>
                        </div>
                        <div className="form-group">
                          <label>Start Date</label>
                          <input
                            type="date"
                            value={newProject.startDate}
                            onChange={(e) => setNewProject({...newProject, startDate: e.target.value})}
                            required
                          />
                        </div>
                      </div>
                      <div className="form-group">
                        <label>Technologies Used</label>
                        <input
                          type="text"
                          value={newProject.technologies}
                          onChange={(e) => setNewProject({...newProject, technologies: e.target.value})}
                          placeholder="e.g., React, Node.js, MongoDB"
                        />
                      </div>
                      <div className="form-row">
                        <div className="form-group">
                          <label>GitHub Repository</label>
                          <input
                            type="url"
                            value={newProject.githubLink}
                            onChange={(e) => setNewProject({...newProject, githubLink: e.target.value})}
                            placeholder="https://github.com/..."
                          />
                        </div>
                        <div className="form-group">
                          <label>Live Demo Link</label>
                          <input
                            type="url"
                            value={newProject.liveLink}
                            onChange={(e) => setNewProject({...newProject, liveLink: e.target.value})}
                            placeholder="https://..."
                          />
                        </div>
                      </div>
                      <div className="form-group">
                        <label>Upload Project Files/Images</label>
                        <div className="file-upload-area">
                          <input
                            type="file"
                            id="file-upload"
                            multiple
                            accept="image/*,.pdf,.doc,.docx,.zip"
                            onChange={handleFileUpload}
                            style={{display: 'none'}}
                          />
                          <label htmlFor="file-upload" className="file-upload-label">
                            <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                              <path d="M21 15V19C21 19.5304 20.7893 20.0391 20.4142 20.4142C20.0391 20.7893 19.5304 21 19 21H5C4.46957 21 3.96086 20.7893 3.58579 20.4142C3.21071 20.0391 3 19.5304 3 19V15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                              <path d="M17 8L12 3L7 8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                              <path d="M12 3V15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                            </svg>
                            <span>Click to upload files</span>
                            <span className="file-hint">Images, PDFs, Documents, or ZIP files</span>
                          </label>
                        </div>
                        {uploadedFiles.length > 0 && (
                          <div className="uploaded-files-list">
                            {uploadedFiles.map((file, index) => (
                              <div key={index} className="uploaded-file-item">
                                <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                  <path d="M13 2H6C5.46957 2 4.96086 2.21071 4.58579 2.58579C4.21071 2.96086 4 3.46957 4 4V20C4 20.5304 4.21071 21.0391 4.58579 21.4142C4.96086 21.7893 5.46957 22 6 22H18C18.5304 22 19.0391 21.7893 19.4142 21.4142C19.7893 21.0391 20 20.5304 20 20V9L13 2Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                                  <path d="M13 2V9H20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                                </svg>
                                <div className="file-info">
                                  <span className="file-name">{file.name}</span>
                                  <span className="file-size">{(file.size / 1024).toFixed(2)} KB</span>
                                </div>
                                <button type="button" onClick={() => removeFile(index)} className="remove-file-btn">
                                  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M18 6L6 18M6 6L18 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                                  </svg>
                                </button>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                      <div className="modal-actions">
                        <button type="button" onClick={() => setShowAddProject(false)} className="btn btn-secondary">
                          Cancel
                        </button>
                        <button type="submit" className="btn btn-primary">
                          Add Project
                        </button>
                      </div>
                    </form>
                  </div>
                </div>
              )}

              <div className="projects-grid">
                {projects.map(project => (
                  <div key={project.id} className="project-card">
                    <div className="project-header">
                      <h4>{project.title}</h4>
                      <span className={`status-badge ${project.status.toLowerCase().replace(' ', '-')}`}>
                        {project.status}
                      </span>
                    </div>
                    <p className="project-description">{project.description}</p>
                    <div className="project-meta">
                      <span className="category-tag">{project.category}</span>
                      <span className="project-date">Started: {new Date(project.startDate).toLocaleDateString()}</span>
                    </div>
                    <div className="progress-section">
                      <div className="progress-header">
                        <span>Progress</span>
                        <span className="progress-percentage">{project.progress}%</span>
                      </div>
                      <div className="progress-bar">
                        <div className="progress-fill" style={{width: `${project.progress}%`}}></div>
                      </div>
                    </div>
                    {project.files && project.files.length > 0 && (
                      <div className="project-files-section">
                        <h5>Uploaded Files ({project.files.length})</h5>
                        <div className="files-list">
                          {project.files.map((file, idx) => (
                            <div key={idx} className="file-item">
                              <span className="file-name">{file.name}</span>
                              <div className="file-actions-inline">
                                <button 
                                  onClick={() => viewFile(file.name)}
                                  className="file-action-btn"
                                  title="View File"
                                >
                                  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M1 12S5 4 12 4s11 8 11 8-4 8-11 8-11-8-11-8Z" stroke="currentColor" strokeWidth="2"/>
                                    <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="2"/>
                                  </svg>
                                </button>
                                <button 
                                  onClick={() => downloadFile(file.name)}
                                  className="file-action-btn"
                                  title="Download File"
                                >
                                  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M21 15V19C21 19.5304 20.7893 20.0391 20.4142 20.4142C20.0391 20.7893 19.5304 21 19 21H5C4.46957 21 3.96086 20.7893 3.58579 20.4142C3.21071 20.0391 3 19.5304 3 19V15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                                    <path d="M7 10L12 15L17 10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                                    <path d="M12 15V3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                                  </svg>
                                </button>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                    <div className="project-actions">
                      <button className="btn btn-small btn-secondary">Edit</button>
                      <button className="btn btn-small btn-primary">View Details</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'milestones' && (
            <div className="content-section">
              <div className="section-header">
                <h3>Project Milestones</h3>
              </div>
              <div className="milestones-container">
                {projects.map(project => {
                  const projectMilestones = getProjectMilestones(project.id);
                  return projectMilestones.length > 0 && (
                    <div key={project.id} className="milestone-group">
                      <h4 className="milestone-project-title">{project.title}</h4>
                      <div className="milestones-list">
                        {projectMilestones.map(milestone => (
                          <div key={milestone.id} className="milestone-item">
                            <input
                              type="checkbox"
                              checked={milestone.completed}
                              onChange={() => toggleMilestone(milestone.id)}
                              className="milestone-checkbox"
                            />
                            <div className="milestone-content">
                              <span className={milestone.completed ? 'milestone-title completed' : 'milestone-title'}>
                                {milestone.title}
                              </span>
                              <span className="milestone-date">Due: {new Date(milestone.date).toLocaleDateString()}</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {activeTab === 'achievements' && (
            <div className="content-section">
              <div className="section-header">
                <h3>Achievements & Certifications</h3>
                <button className="btn btn-primary">+ Add Achievement</button>
              </div>
              <div className="achievements-grid">
                <div className="achievement-card gold">
                  <div className="achievement-icon">
                    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M12 15C15.866 15 19 11.866 19 8C19 4.13401 15.866 1 12 1C8.13401 1 5 4.13401 5 8C5 11.866 8.13401 15 12 15Z" stroke="currentColor" strokeWidth="2"/>
                      <path d="M8.21 13.89L7 23L12 20L17 23L15.79 13.88" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                  <h4>Top Student Award</h4>
                  <p>Awarded for excellent academic performance</p>
                  <span className="achievement-date">February 2026</span>
                </div>
                <div className="achievement-card silver">
                  <div className="achievement-icon">
                    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M22 11.08V12C21.9988 14.1564 21.3005 16.2547 20.0093 17.9818C18.7182 19.7088 16.9033 20.9725 14.8354 21.5839C12.7674 22.1953 10.5573 22.1219 8.53447 21.3746C6.51168 20.6273 4.78465 19.2461 3.61096 17.4371C2.43727 15.628 1.87979 13.4881 2.02168 11.3363C2.16356 9.18455 2.99721 7.13631 4.39828 5.49706C5.79935 3.85781 7.69279 2.71537 9.79619 2.24013C11.8996 1.7649 14.1003 1.98232 16.07 2.85999" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                      <path d="M22 4L12 14.01L9 11.01" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                  <h4>React.js Certification</h4>
                  <p>Completed advanced React development course</p>
                  <span className="achievement-date">January 2026</span>
                </div>
                <div className="achievement-card bronze">
                  <div className="achievement-icon">
                    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2"/>
                      <path d="M9.09 9C9.3251 8.33167 9.78915 7.76811 10.4 7.40913C11.0108 7.05016 11.7289 6.91894 12.4272 7.03871C13.1255 7.15849 13.7588 7.52152 14.2151 8.06353C14.6713 8.60553 14.9211 9.29152 14.92 10C14.92 12 11.92 13 11.92 13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      <path d="M12 17H12.01" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                  <h4>Problem Solver Badge</h4>
                  <p>Successfully solved 50+ coding challenges</p>
                  <span className="achievement-date">December 2025</span>
                </div>
                <div className="achievement-card">
                  <div className="achievement-icon">
                    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M17 21V19C17 17.9391 16.5786 16.9217 15.8284 16.1716C15.0783 15.4214 14.0609 15 13 15H5C3.93913 15 2.92172 15.4214 2.17157 16.1716C1.42143 16.9217 1 17.9391 1 19V21" stroke="currentColor" strokeWidth="2"/>
                      <circle cx="9" cy="7" r="4" stroke="currentColor" strokeWidth="2"/>
                      <path d="M23 21V19C22.9993 18.1137 22.7044 17.2528 22.1614 16.5523C21.6184 15.8519 20.8581 15.3516 20 15.13" stroke="currentColor" strokeWidth="2"/>
                      <path d="M16 3.13C16.8604 3.35031 17.623 3.85071 18.1676 4.55232C18.7122 5.25392 19.0078 6.11683 19.0078 7.005C19.0078 7.89318 18.7122 8.75608 18.1676 9.45769C17.623 10.1593 16.8604 10.6597 16 10.88" stroke="currentColor" strokeWidth="2"/>
                    </svg>
                  </div>
                  <h4>Team Collaboration</h4>
                  <p>Contributed to 3 group projects successfully</p>
                  <span className="achievement-date">November 2025</span>
                </div>
              </div>
              <div className="skills-section">
                <h4>Skills & Competencies</h4>
                <div className="skills-grid">
                  <div className="skill-item">
                    <div className="skill-header">
                      <span>JavaScript</span>
                      <span>90%</span>
                    </div>
                    <div className="progress-bar">
                      <div className="progress-fill" style={{width: '90%'}}></div>
                    </div>
                  </div>
                  <div className="skill-item">
                    <div className="skill-header">
                      <span>React</span>
                      <span>85%</span>
                    </div>
                    <div className="progress-bar">
                      <div className="progress-fill" style={{width: '85%'}}></div>
                    </div>
                  </div>
                  <div className="skill-item">
                    <div className="skill-header">
                      <span>Node.js</span>
                      <span>75%</span>
                    </div>
                    <div className="progress-bar">
                      <div className="progress-fill" style={{width: '75%'}}></div>
                    </div>
                  </div>
                  <div className="skill-item">
                    <div className="skill-header">
                      <span>Database Design</span>
                      <span>80%</span>
                    </div>
                    <div className="progress-bar">
                      <div className="progress-fill" style={{width: '80%'}}></div>
                    </div>
                  </div>
                  <div className="skill-item">
                    <div className="skill-header">
                      <span>UI/UX Design</span>
                      <span>70%</span>
                    </div>
                    <div className="progress-bar">
                      <div className="progress-fill" style={{width: '70%'}}></div>
                    </div>
                  </div>
                  <div className="skill-item">
                    <div className="skill-header">
                      <span>Git & Version Control</span>
                      <span>88%</span>
                    </div>
                    <div className="progress-bar">
                      <div className="progress-fill" style={{width: '88%'}}></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'activity' && (
            <div className="content-section">
              <div className="section-header">
                <h3>Recent Activity</h3>
              </div>
              <div className="activity-timeline">
                <div className="timeline-item">
                  <div className="timeline-marker"></div>
                  <div className="timeline-content">
                    <div className="timeline-header">
                      <h4>Project Updated</h4>
                      <span className="timeline-date">2 hours ago</span>
                    </div>
                    <p>Updated progress on "E-Commerce Website" to 75%</p>
                  </div>
                </div>
                <div className="timeline-item">
                  <div className="timeline-marker"></div>
                  <div className="timeline-content">
                    <div className="timeline-header">
                      <h4>Milestone Completed</h4>
                      <span className="timeline-date">1 day ago</span>
                    </div>
                    <p>Completed "Implement Auth System" milestone</p>
                  </div>
                </div>
                <div className="timeline-item">
                  <div className="timeline-marker"></div>
                  <div className="timeline-content">
                    <div className="timeline-header">
                      <h4>New Project Added</h4>
                      <span className="timeline-date">3 days ago</span>
                    </div>
                    <p>Started new project "Mobile App UI Design"</p>
                  </div>
                </div>
                <div className="timeline-item">
                  <div className="timeline-marker"></div>
                  <div className="timeline-content">
                    <div className="timeline-header">
                      <h4>Achievement Unlocked</h4>
                      <span className="timeline-date">1 week ago</span>
                    </div>
                    <p>Earned "React.js Certification" badge</p>
                  </div>
                </div>
                <div className="timeline-item">
                  <div className="timeline-marker"></div>
                  <div className="timeline-content">
                    <div className="timeline-header">
                      <h4>Feedback Received</h4>
                      <span className="timeline-date">2 weeks ago</span>
                    </div>
                    <p>Received feedback on "Database System" project</p>
                  </div>
                </div>
              </div>
              <div className="activity-stats">
                <h4>This Month's Activity</h4>
                <div className="stats-overview">
                  <div className="stat-card">
                    <div className="stat-value">12</div>
                    <div className="stat-label">Projects Updated</div>
                  </div>
                  <div className="stat-card">
                    <div className="stat-value">8</div>
                    <div className="stat-label">Milestones Completed</div>
                  </div>
                  <div className="stat-card">
                    <div className="stat-value">24</div>
                    <div className="stat-label">Hours Logged</div>
                  </div>
                  <div className="stat-card">
                    <div className="stat-value">3</div>
                    <div className="stat-label">Achievements Earned</div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'portfolio' && (
            <div className="content-section">
              <div className="section-header">
                <h3>My Portfolio</h3>
                <button className="btn btn-primary">Export Portfolio</button>
              </div>
              <div className="portfolio-stats">
                <div className="stat-card">
                  <div className="stat-value">{projects.length}</div>
                  <div className="stat-label">Total Projects</div>
                </div>
                <div className="stat-card">
                  <div className="stat-value">{projects.filter(p => p.status === 'Completed').length}</div>
                  <div className="stat-label">Completed</div>
                </div>
                <div className="stat-card">
                  <div className="stat-value">{projects.filter(p => p.status === 'In Progress').length}</div>
                  <div className="stat-label">In Progress</div>
                </div>
                <div className="stat-card">
                  <div className="stat-value">{Math.round(projects.reduce((sum, p) => sum + p.progress, 0) / projects.length)}%</div>
                  <div className="stat-label">Avg Progress</div>
                </div>
              </div>
              <div className="portfolio-showcase">
                <h4>Featured Projects</h4>
                <div className="showcase-grid">
                  {projects.filter(p => p.status === 'Completed').map(project => (
                    <div key={project.id} className="showcase-card">
                      <div className="showcase-image">
                        <div className="placeholder-image">
                          <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <rect x="3" y="3" width="18" height="18" rx="2" stroke="currentColor" strokeWidth="2"/>
                            <circle cx="8.5" cy="8.5" r="1.5" fill="currentColor"/>
                            <path d="M21 15L16 10L5 21" stroke="currentColor" strokeWidth="2"/>
                          </svg>
                        </div>
                      </div>
                      <div className="showcase-info">
                        <h5>{project.title}</h5>
                        <p>{project.description}</p>
                        <span className="category-tag">{project.category}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default StudentDashboard;
