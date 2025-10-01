export enum TaskStatus {
  PENDING = 'pending',
  IN_PROGRESS = 'in_progress',
  DONE = 'done',
}

export interface Task {
  id: number;
  title: string;
  description?: string;
  assignedToUserId?: number;
  teamId: number;
  status: TaskStatus;
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateTaskData {
  title: string;
  description?: string;
  assignedToUserId?: number;
  teamId: number;
  status?: TaskStatus;
}

export interface UpdateTaskData {
  title?: string;
  description?: string;
  assignedToUserId?: number;
  status?: TaskStatus;
}