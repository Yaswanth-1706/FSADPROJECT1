const API_BASE_URL = 'http://localhost:5000/api';

// Register
export const registerUser = async (userData) => {
  const response = await fetch(`${API_BASE_URL}/auth/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(userData)
  });
  return response.json();
};

// Login
export const loginUser = async (email, password) => {
  const response = await fetch(`${API_BASE_URL}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password })
  });
  return response.json();
};

// Get all users
export const getAllUsers = async () => {
  const response = await fetch(`${API_BASE_URL}/users`);
  return response.json();
};

// Create project
export const createProject = async (projectData) => {
  const response = await fetch(`${API_BASE_URL}/projects`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(projectData)
  });
  return response.json();
};

// Get all projects
export const getAllProjects = async () => {
  const response = await fetch(`${API_BASE_URL}/projects`);
  return response.json();
};

// Grade project
export const gradeProject = async (projectId, grade, feedback) => {
  const response = await fetch(`${API_BASE_URL}/projects/${projectId}/grade`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ grade, feedback })
  });
  return response.json();
};

// Delete user
export const deleteUser = async (userId) => {
  const response = await fetch(`${API_BASE_URL}/users/${userId}`, {
    method: 'DELETE'
  });
  return response.json();
};
