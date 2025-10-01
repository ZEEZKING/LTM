import { Injectable, Inject } from '@nestjs/common';
import { eq } from 'drizzle-orm';
import { NodePgDatabase } from 'drizzle-orm/node-postgres';
import * as schema from '../database/schema';
import { TaskRepository } from '../../domain/repositories/task.repository';
import { Task, CreateTaskData, UpdateTaskData, TaskStatus } from '../../domain/entities/task.entity';

@Injectable()
export class DrizzleTaskRepository implements TaskRepository {
  constructor(
    @Inject('DATABASE_CONNECTION')
    private db: NodePgDatabase<typeof schema>,
  ) {}

  async create(data: CreateTaskData): Promise<Task> {
    const [task] = await this.db
      .insert(schema.tasks)
      .values({
        title: data.title,
        description: data.description,
        assignedToUserId: data.assignedToUserId,
        teamId: data.teamId,
        status: data.status || TaskStatus.PENDING,
      })
      .returning();

    return this.mapToEntity(task);
  }

  async findById(id: number): Promise<Task | null> {
    const task = await this.db
      .select()
      .from(schema.tasks)
      .where(eq(schema.tasks.id, id))
      .limit(1);

    return task.length > 0 ? this.mapToEntity(task[0]) : null;
  }

  async findByTeamId(teamId: number): Promise<Task[]> {
    const tasks = await this.db
      .select()
      .from(schema.tasks)
      .where(eq(schema.tasks.teamId, teamId));

    return tasks.map(task => this.mapToEntity(task));
  }

  async findByAssignedUserId(userId: number): Promise<Task[]> {
    const tasks = await this.db
      .select()
      .from(schema.tasks)
      .where(eq(schema.tasks.assignedToUserId, userId));

    return tasks.map(task => this.mapToEntity(task));
  }

  async findAll(): Promise<Task[]> {
    const tasks = await this.db.select().from(schema.tasks);
    return tasks.map(task => this.mapToEntity(task));
  }

  async update(id: number, data: UpdateTaskData): Promise<Task> {
    const [task] = await this.db
      .update(schema.tasks)
      .set({
        ...data,
        updatedAt: new Date(),
      })
      .where(eq(schema.tasks.id, id))
      .returning();

    return this.mapToEntity(task);
  }

  async delete(id: number): Promise<void> {
    await this.db.delete(schema.tasks).where(eq(schema.tasks.id, id));
  }

  private mapToEntity(task: any): Task {
    return {
      id: task.id,
      title: task.title,
      description: task.description,
      assignedToUserId: task.assignedToUserId,
      teamId: task.teamId,
      status: task.status as TaskStatus,
      createdAt: task.createdAt,
      updatedAt: task.updatedAt,
    };
  }
}