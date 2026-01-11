export interface User {
  id: number;
  email: string;
  username: string;
  full_name?: string;
  is_active: boolean;
  created_at: string;
}

export interface Project {
  id: number;
  name: string;
  description?: string;
  status: 'active' | 'on_hold' | 'completed' | 'archived';
  owner_id: number;
  created_at: string;
  updated_at?: string;
  task_count?: number;
  completed_task_count?: number;
  member_count?: number;
}

export interface Task {
  id: number;
  title: string;
  description?: string;
  status: 'todo' | 'in_progress' | 'in_review' | 'done';
  priority: 'low' | 'medium' | 'high' | 'urgent';
  project_id: number;
  assignee_id?: number;
  due_date?: string;
  created_at: string;
  updated_at?: string;
  completed_at?: string;
}

export interface DashboardStats {
  total_projects: number;
  active_projects: number;
  total_tasks: number;
  completed_tasks: number;
  overdue_tasks: number;
  tasks_in_progress: number;
}

export interface TaskTrend {
  date: string;
  created: number;
  completed: number;
}
