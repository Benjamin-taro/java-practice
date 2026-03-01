export interface Task {
  id?: number;
  title: string;
  description?: string;
  status: 'TODO' | 'IN_PROGRESS' | 'DONE';
  userId?: number;
  userName?: string;
  createdAt?: string;
}

export interface TaskPage {
  content: Task[];
  totalPages: number;
  totalElements: number;
  number: number;
  size: number;
}

export interface ApiError {
  error: string;
  message: string;
  status: number;
}
