import { useState, useEffect } from 'react';

const FacultyDashboard = ({ user, onLogout, allProjects, setAllProjects, registeredUsers }) => {
  const [activeTab, setActiveTab] = useState('submissions');
  const [submissions, setSubmissions] = useState([]);
  const [selectedSubmission, setSelectedSubmission] = useState(null);
  const [grade, setGrade] = useState('');
  const [feedback, setFeedback] = useState('');
  const [showGradeModal, setShowGradeModal] = useState(false);

  // Initialize submissions from allProjects
  useEffect(() => {
    const submissionsList = allProjects.map(project => ({
      id: project.id,
      studentId: project.studentId,
      studentName: project.studentName,
      projectTitle: project.title,
      submittedDate: project.createdDate ? new Date(project.createdDate).toLocaleDateString() : 'N/A',
      status: project.status || 'Pending Review',
      progress: project.progress || 0,
      category: project.category,
      files: project.files || [],
      description: project.description,
      grade: project.grade || null,
      feedback: project.feedback || ''
    }));
    setSubmissions(submissionsList);
  }, [allProjects]);

  const downloadFile = (fileName) => {
    alert(`Downloading: ${fileName}`);
  };

  const viewFile = (fileName) => {
    alert(`Viewing: ${fileName}`);
  };

  const handleGradeSubmission = (submission) => {
    setSelectedSubmission(submission);
    setGrade(submission.grade || '');
    setFeedback(submission.feedback || '');
    setShowGradeModal(true);
  };

  const handleSubmitGrade = (e) => {
    e.preventDefault();
    
    // Update in allProjects
    const updatedProjects = allProjects.map(proj =>
      proj.id === selectedSubmission.id
        ? { ...proj, grade: grade, feedback: feedback, status: 'Graded' }
        : proj
    );
    setAllProjects(updatedProjects);

    // Update submissions state
    setSubmissions(submissions.map(sub =>
      sub.id === selectedSubmission.id
        ? { ...sub, grade: grade, feedback: feedback, status: 'Graded' }
        : sub
    ));

    setShowGradeModal(false);
    setGrade('');
    setFeedback('');
    setSelectedSubmission(null);
  };

  const pendingCount = submissions.filter(s => s.status === 'Pending Review').length;
  const gradedCount = submissions.filter(s => s.status === 'Graded').length;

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
            <h2>Faculty Dashboard</h2>
          </div>
          <div className="header-right">
            <div className="user-info">
              <div className="user-avatar">{user.name.charAt(0).toUpperCase()}</div>
              <div className="user-details">
                <span className="user-name">{user.name}</span>
                <span className="user-role">Faculty</span>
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
              className={activeTab === 'submissions' ? 'nav-item active' : 'nav-item'}
              onClick={() => setActiveTab('submissions')}
            >
              <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M9 12H15M9 16H15M17 21H7C5.89543 21 5 20.1046 5 19V5C5 3.89543 5.89543 3 7 3H12.5858C12.851 3 13.1054 3.10536 13.2929 3.29289L18.7071 8.70711C18.8946 8.89464 19 9.149 19 9.41421V19C19 20.1046 18.1046 21 17 21Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
              </svg>
              Submissions
              {pendingCount > 0 && <span className="nav-badge">{pendingCount}</span>}
            </button>
            <button 
              className={activeTab === 'students' ? 'nav-item active' : 'nav-item'}
              onClick={() => setActiveTab('students')}
            >
              <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M17 21V19C17 17.9391 16.5786 16.9217 15.8284 16.1716C15.0783 15.4214 14.0609 15 13 15H5C3.93913 15 2.92172 15.4214 2.17157 16.1716C1.42143 16.9217 1 17.9391 1 19V21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <circle cx="9" cy="7" r="4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M23 21V19C22.9993 18.1137 22.7044 17.2528 22.1614 16.5523C21.6184 15.8519 20.8581 15.3516 20 15.13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M16 3.13C16.8604 3.35031 17.623 3.85071 18.1676 4.55232C18.7122 5.25392 19.0078 6.11683 19.0078 7.005C19.0078 7.89318 18.7122 8.75608 18.1676 9.45769C17.623 10.1593 16.8604 10.6597 16 10.88" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              Students
            </button>
            <button 
              className={activeTab === 'progress' ? 'nav-item active' : 'nav-item'}
              onClick={() => setActiveTab('progress')}
            >
              <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M22 12H18L15 21L9 3L6 12H2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              Progress Overview
            </button>
          </nav>
        </aside>

        <main className="main-content">
          {activeTab === 'submissions' && (
            <div className="content-section">
              <div className="section-header">
                <h3>Project Submissions</h3>
                <div className="filter-group">
                  <select className="filter-select">
                    <option>All Submissions</option>
                    <option>Pending Review</option>
                    <option>Reviewed</option>
                  </select>
                </div>
              </div>

              <div className="stats-overview">
                <div className="stat-card">
                  <div className="stat-value">{submissions.length}</div>
                  <div className="stat-label">Total Submissions</div>
                </div>
                <div className="stat-card warning">
                  <div className="stat-value">{pendingCount}</div>
                  <div className="stat-label">Pending Review</div>
                </div>
                <div className="stat-card success">
                  <div className="stat-value">{gradedCount}</div>
                  <div className="stat-label">Graded</div>
                </div>
              </div>

              {showGradeModal && selectedSubmission && (
                <div className="modal-overlay">
                  <div className="modal">
                    <div className="modal-header">
                      <h4>Grade & Feedback</h4>
                      <button onClick={() => setShowGradeModal(false)} className="close-btn">&times;</button>
                    </div>
                    <div className="submission-details">
                      <p><strong>Student:</strong> {selectedSubmission.studentName}</p>
                      <p><strong>Project:</strong> {selectedSubmission.projectTitle}</p>
                      <p><strong>Category:</strong> {selectedSubmission.category}</p>
                      <p><strong>Submitted:</strong> {selectedSubmission.submittedDate}</p>
                    </div>
                    {selectedSubmission.files && selectedSubmission.files.length > 0 && (
                      <div className="submission-files">
                        <h5>Submitted Files</h5>
                        <div className="files-list">
                          {selectedSubmission.files.map((file, idx) => (
                            <div key={idx} className="file-item">
                              <span className="file-name">{file.name}</span>
                              <div className="file-actions-inline">
                                <button 
                                  type="button"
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
                                  type="button"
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
                    <form onSubmit={handleSubmitGrade} className="modal-form">
                      <div className="form-group">
                        <label>Grade (A+, A, B+, B, C+, C, D, F)</label>
                        <select
                          value={grade}
                          onChange={(e) => setGrade(e.target.value)}
                          required
                        >
                          <option value="">Select Grade</option>
                          <option value="A+">A+ (95-100)</option>
                          <option value="A">A (90-94)</option>
                          <option value="B+">B+ (85-89)</option>
                          <option value="B">B (80-84)</option>
                          <option value="C+">C+ (75-79)</option>
                          <option value="C">C (70-74)</option>
                          <option value="D">D (60-69)</option>
                          <option value="F">F (Below 60)</option>
                        </select>
                      </div>
                      <div className="form-group">
                        <label>Feedback & Comments</label>
                        <textarea
                          value={feedback}
                          onChange={(e) => setFeedback(e.target.value)}
                          placeholder="Provide constructive feedback..."
                          rows="5"
                        />
                      </div>
                      <div className="modal-actions">
                        <button type="button" onClick={() => setShowGradeModal(false)} className="btn btn-secondary">
                          Cancel
                        </button>
                        <button type="submit" className="btn btn-primary">
                          Submit Grade & Feedback
                        </button>
                      </div>
                    </form>
                  </div>
                </div>
              )}

              <div className="submissions-list">
                {submissions.map(submission => (
                  <div key={submission.id} className="submission-card">
                    <div className="submission-header">
                      <div className="submission-info">
                        <h4>{submission.projectTitle}</h4>
                        <p className="student-name">By {submission.studentName}</p>
                      </div>
                      <span className={`status-badge ${submission.status.toLowerCase().replace(' ', '-')}`}>
                        {submission.status}
                      </span>
                    </div>
                    <div className="submission-meta">
                      <span className="category-tag">{submission.category}</span>
                      <span className="submission-date">Submitted: {new Date(submission.submittedDate).toLocaleDateString()}</span>
                    </div>
                    <div className="progress-section">
                      <div className="progress-header">
                        <span>Completion</span>
                        <span className="progress-percentage">{submission.progress}%</span>
                      </div>
                      <div className="progress-bar">
                        <div className="progress-fill" style={{width: `${submission.progress}%`}}></div>
                      </div>
                    </div>
                    {submission.grade && (
                      <div className="submission-grade">
                        <div className="grade-badge">{submission.grade}</div>
                        <strong>Grade:</strong>
                      </div>
                    )}
                    {submission.feedback && (
                      <div className="feedback-preview">
                        <strong>Feedback:</strong>
                        <p>{submission.feedback}</p>
                      </div>
                    )}
                    <div className="submission-actions">
                      <button className="btn btn-small btn-secondary">View Details</button>
                      <button 
                        onClick={() => handleGradeSubmission(submission)}
                        className="btn btn-small btn-primary"
                      >
                        {submission.grade ? 'Edit Grade' : 'Grade & Feedback'}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'students' && (
            <div className="content-section">
              <div className="section-header">
                <h3>Students</h3>
                <input type="search" placeholder="Search students..." className="search-input" />
              </div>
              <div className="students-grid">
                {students.map(student => {
                  const studentProjects = submissions.filter(s => s.studentId === student.id);
                  const avgProgress = studentProjects.length > 0 
                    ? Math.round(studentProjects.reduce((sum, p) => sum + p.progress, 0) / studentProjects.length)
                    : 0;
                  
                  return (
                    <div key={student.id} className="student-card">
                      <div className="student-avatar-large">{student.name.charAt(0)}</div>
                      <h4>{student.name}</h4>
                      <p className="student-email">{student.email}</p>
                      <div className="student-stats">
                        <div className="student-stat">
                          <span className="stat-value">{studentProjects.length}</span>
                          <span className="stat-label">Projects</span>
                        </div>
                        <div className="student-stat">
                          <span className="stat-value">{avgProgress}%</span>
                          <span className="stat-label">Avg Progress</span>
                        </div>
                      </div>
                      <button className="btn btn-small btn-primary btn-full">View Portfolio</button>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {activeTab === 'progress' && (
            <div className="content-section">
              <div className="section-header">
                <h3>Progress Overview</h3>
              </div>
              <div className="progress-overview">
                {students.map(student => {
                  const studentProjects = submissions.filter(s => s.studentId === student.id);
                  return (
                    <div key={student.id} className="progress-card">
                      <div className="progress-card-header">
                        <div className="student-info-inline">
                          <div className="user-avatar small">{student.name.charAt(0)}</div>
                          <span className="student-name">{student.name}</span>
                        </div>
                        <span className="project-count">{studentProjects.length} projects</span>
                      </div>
                      <div className="projects-progress">
                        {studentProjects.map(project => (
                          <div key={project.id} className="project-progress-item">
                            <div className="project-progress-info">
                              <span className="project-title">{project.projectTitle}</span>
                              <span className="progress-percentage">{project.progress}%</span>
                            </div>
                            <div className="progress-bar small">
                              <div className="progress-fill" style={{width: `${project.progress}%`}}></div>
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
        </main>
      </div>
    </div>
  );
};

export default FacultyDashboard;
