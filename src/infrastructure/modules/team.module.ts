import { Module } from '@nestjs/common';
import { TeamController } from '../../presentation/controllers/team.controller';
import { TeamService } from '../../application/services/team.service';
import { ActivityLogService } from '../../application/services/activity-log.service';
import { DrizzleTeamRepository } from '../repositories/drizzle-team.repository';
import { DrizzleTeamMemberRepository } from '../repositories/drizzle-team-member.repository';
import { DrizzleOrganizationRepository } from '../repositories/drizzle-organization.repository';
import { DrizzleActivityLogRepository } from '../repositories/drizzle-activity-log.repository';

@Module({
  controllers: [TeamController],
  providers: [
    TeamService,
    ActivityLogService,
    DrizzleTeamRepository,
    DrizzleTeamMemberRepository,
    DrizzleOrganizationRepository,
    DrizzleActivityLogRepository,
    {
      provide: 'TeamRepository',
      useClass: DrizzleTeamRepository,
    },
    {
      provide: 'TeamMemberRepository',
      useClass: DrizzleTeamMemberRepository,
    },
    {
      provide: 'OrganizationRepository',
      useClass: DrizzleOrganizationRepository,
    },
    {
      provide: 'ActivityLogRepository',
      useClass: DrizzleActivityLogRepository,
    },
  ],
})
export class TeamModule {}