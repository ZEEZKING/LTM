import { Module } from '@nestjs/common';
import { OrganizationController } from '../../presentation/controllers/organization.controller';
import { OrganizationService } from '../../application/services/organization.service';
import { ActivityLogService } from '../../application/services/activity-log.service';
import { DrizzleOrganizationRepository } from '../repositories/drizzle-organization.repository';
import { DrizzleTeamRepository } from '../repositories/drizzle-team.repository';
import { DrizzleActivityLogRepository } from '../repositories/drizzle-activity-log.repository';

@Module({
  controllers: [OrganizationController],
  providers: [
    OrganizationService,
    ActivityLogService,
    DrizzleOrganizationRepository,
    DrizzleTeamRepository,
    DrizzleActivityLogRepository,
    {
      provide: 'OrganizationRepository',
      useClass: DrizzleOrganizationRepository,
    },
    {
      provide: 'TeamRepository',
      useClass: DrizzleTeamRepository,
    },
    {
      provide: 'ActivityLogRepository',
      useClass: DrizzleActivityLogRepository,
    },
  ],
})
export class OrganizationModule {}