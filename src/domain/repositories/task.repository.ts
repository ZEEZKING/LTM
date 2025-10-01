import { Task, CreateTaskData, UpdateTaskData } from '../entities/task.entity';

export interface TaskRepository {
  create(data: CreateTaskData): Promise<Task>;
  findById(id: number): Promise<Task | null>;
  findByTeamId(teamId: number): Promise<Task[]>;
  findByAssignedUserId(userId: number): Promise<Task[]>;
  findAll(): Promise<Task[]>;
  update(id: number, data: UpdateTaskData): Promise<Task>;
  delete(id: number): Promise<void>;
}