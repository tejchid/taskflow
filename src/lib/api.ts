import axios from 'axios';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';

export const api = axios.create({
  baseURL: API_URL,
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const authAPI = {
  signup: (data: { email: string; username: string; password: string; full_name?: string }) =>
    api.post('/api/auth/signup', data),
  
  login: (data: { email: string; password: string }) =>
    api.post('/api/auth/login', data),
  
  logout: () =>
    api.post('/api/auth/logout'),
  
  me: () =>
    api.get('/api/auth/me'),
};

export const projectsAPI = {
  getAll: () =>
    api.get('/api/projects/'),
  
  getById: (id: number) =>
    api.get(`/api/projects/${id}`),
  
  create: (data: { name: string; description?: string; status?: string }) =>
    api.post('/api/projects/', data),
  
  delete: (id: number) =>
    api.delete(`/api/projects/${id}`),
};

export const tasksAPI = {
  getAll: (projectId?: number) =>
    api.get('/api/tasks/', { params: { project_id: projectId } }),
  
  create: (data: any) =>
    api.post('/api/tasks/', data),
  
  update: (id: number, data: any) =>
    api.put(`/api/tasks/${id}`, data),
  
  delete: (id: number) =>
    api.delete(`/api/tasks/${id}`),
};

export const analyticsAPI = {
  getDashboard: () =>
    api.get('/api/analytics/dashboard'),
};
