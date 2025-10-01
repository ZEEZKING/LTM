import { Injectable, Inject, NotFoundException } from '@nestjs/common';
import { ActivityLogRepository } from '../../domain/repositories/activity-log.repository';
import { ActivityLog, CreateActivityLogData } from '../../domain/entities/activity-log.entity';

@Injectable()
export class ActivityLogService {
  constructor(@Inject('ActivityLogRepository') private activityLogRepository: ActivityLogRepository) {}

  async create(data: CreateActivityLogData): Promise<ActivityLog> {
    return this.activityLogRepository.create(data);
  }

  async findByUserId(userId: number): Promise<ActivityLog[]> {
    return this.activityLogRepository.findByUserId(userId);
  }

  async findAll(): Promise<ActivityLog[]> {
    return this.activityLogRepository.findAll();
  }
}