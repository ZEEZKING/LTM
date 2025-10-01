import { ActivityLog, CreateActivityLogData } from '../entities/activity-log.entity';

export interface ActivityLogRepository {
  create(data: CreateActivityLogData): Promise<ActivityLog>;
  findByUserId(userId: number): Promise<ActivityLog[]>;
  findAll(): Promise<ActivityLog[]>;
}