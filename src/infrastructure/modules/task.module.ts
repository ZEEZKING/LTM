import { Module } from '@nestjs/common';
import { TaskController } from '../../presentation/controllers/task.controller';
import { TaskService } from '../../application/services/task.service';
import { ActivityLogService } from '../../application/services/activity-log.service';
import { DrizzleTaskRepository } from '../repositories/drizzle-task.repository';
import { DrizzleTeamRepository } from '../repositories/drizzle-team.repository';
import { DrizzleOrganizationRepository } from '../repositories/drizzle-organization.repository';
import { DrizzleTeamMemberRepository } from '../repositories/drizzle-team-member.repository';
import { DrizzleActivityLogRepository } from '../repositories/drizzle-activity-log.repository';

@Module({
  controllers: [TaskController],
  providers: [
    TaskService,
    ActivityLogService,
    DrizzleTaskRepository,
    DrizzleTeamRepository,
    DrizzleOrganizationRepository,
    DrizzleTeamMemberRepository,
    DrizzleActivityLogRepository,
    {
      provide: 'TaskRepository',
      useClass: DrizzleTaskRepository,
    },
    {
      provide: 'TeamRepository',
      useClass: DrizzleTeamRepository,
    },
    {
      provide: 'OrganizationRepository',
      useClass: DrizzleOrganizationRepository,
    },
    {
      provide: 'TeamMemberRepository',
      useClass: DrizzleTeamMemberRepository,
    },
    {
      provide: 'ActivityLogRepository',
      useClass: DrizzleActivityLogRepository,
    },
  ],
})
export class TaskModule {}