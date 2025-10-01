import { Injectable, Inject } from '@nestjs/common';
import { eq } from 'drizzle-orm';
import { NodePgDatabase } from 'drizzle-orm/node-postgres';
import * as schema from '../database/schema';
import { ActivityLogRepository } from '../../domain/repositories/activity-log.repository';
import { ActivityLog, CreateActivityLogData } from '../../domain/entities/activity-log.entity';

@Injectable()
export class DrizzleActivityLogRepository implements ActivityLogRepository {
  constructor(
    @Inject('DATABASE_CONNECTION')
    private db: NodePgDatabase<typeof schema>,
  ) {}

  async create(data: CreateActivityLogData): Promise<ActivityLog> {
    const [activityLog] = await this.db
      .insert(schema.activityLogs)
      .values({
        userId: data.userId,
        action: data.action,
        details: data.details,
      })
      .returning();

    return this.mapToEntity(activityLog);
  }

  async findByUserId(userId: number): Promise<ActivityLog[]> {
    const activityLogs = await this.db
      .select()
      .from(schema.activityLogs)
      .where(eq(schema.activityLogs.userId, userId));

    return activityLogs.map(log => this.mapToEntity(log));
  }

  async findAll(): Promise<ActivityLog[]> {
    const activityLogs = await this.db.select().from(schema.activityLogs);
    return activityLogs.map(log => this.mapToEntity(log));
  }

  private mapToEntity(activityLog: any): ActivityLog {
    return {
      id: activityLog.id,
      userId: activityLog.userId,
      action: activityLog.action,
      details: activityLog.details,
      timestamp: activityLog.timestamp,
    };
  }
}