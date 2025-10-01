import { Module } from '@nestjs/common';
import { ActivityLogController } from '../../presentation/controllers/activity-log.controller';
import { ActivityLogService } from '../../application/services/activity-log.service';
import { DrizzleActivityLogRepository } from '../repositories/drizzle-activity-log.repository';

@Module({
  controllers: [ActivityLogController],
  providers: [
    ActivityLogService,
    DrizzleActivityLogRepository,
    {
      provide: 'ActivityLogRepository',
      useClass: DrizzleActivityLogRepository,
    },
  ],
})
export class ActivityLogModule {}