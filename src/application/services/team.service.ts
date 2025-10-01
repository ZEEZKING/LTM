import { Injectable, Inject, NotFoundException, ForbiddenException, ConflictException } from '@nestjs/common';
import { TeamRepository } from '../../domain/repositories/team.repository';
import { TeamMemberRepository } from '../../domain/repositories/team-member.repository';
import { OrganizationRepository } from '../../domain/repositories/organization.repository';
import { Team, CreateTeamData, UpdateTeamData } from '../../domain/entities/team.entity';
import { CreateTeamMemberData } from '../../domain/entities/team-member.entity';
import { ActivityLogRepository } from '../../domain/repositories/activity-log.repository';

@Injectable()
export class TeamService {
  constructor(
    @Inject('TeamRepository') private teamRepository: TeamRepository,
    @Inject('TeamMemberRepository') private teamMemberRepository: TeamMemberRepository,
    @Inject('OrganizationRepository') private organizationRepository: OrganizationRepository,
    @Inject('ActivityLogRepository') private activityLogRepository: ActivityLogRepository,
  ) {}

  async create(data: CreateTeamData, currentUserId: number): Promise<Team> {
    // Verify organization exists and user has access
    const organization = await this.organizationRepository.findById(data.organizationId);
    if (!organization) {
      throw new NotFoundException('Organization not found');
    }

    if (organization.createdBy !== currentUserId) {
      throw new ForbiddenException('Access denied');
    }

    const team = await this.teamRepository.create(data);

    // Log activity
    await this.activityLogRepository.create({
      userId: currentUserId,
      action: 'team_created',
      details: `Team ${team.name} created in organization ${organization.name}`,
    });

    return team;
  }

  async findById(id: number): Promise<Team> {
    const team = await this.teamRepository.findById(id);
    if (!team) {
      throw new NotFoundException('Team not found');
    }
    return team;
  }

  async findByOrganizationId(organizationId: number): Promise<Team[]> {
    return this.teamRepository.findByOrganizationId(organizationId);
  }

  async findAll(): Promise<Team[]> {
    return this.teamRepository.findAll();
  }

  async update(id: number, data: UpdateTeamData, currentUserId: number): Promise<Team> {
    const team = await this.findById(id);
    
    // Verify user has access to the organization
    const organization = await this.organizationRepository.findById(team.organizationId);
    if (!organization || organization.createdBy !== currentUserId) {
      throw new ForbiddenException('Access denied');
    }

    const updatedTeam = await this.teamRepository.update(id, data);

    // Log activity
    await this.activityLogRepository.create({
      userId: currentUserId,
      action: 'team_updated',
      details: `Team ${updatedTeam.name} updated`,
    });

    return updatedTeam;
  }

  async delete(id: number, currentUserId: number): Promise<void> {
    const team = await this.findById(id);
    
    // Verify user has access to the organization
    const organization = await this.organizationRepository.findById(team.organizationId);
    if (!organization || organization.createdBy !== currentUserId) {
      throw new ForbiddenException('Access denied');
    }

    // Delete all team members first
    const members = await this.teamMemberRepository.findByTeamId(id);
    for (const member of members) {
      await this.teamMemberRepository.delete(member.id);
    }

    await this.teamRepository.delete(id);

    // Log activity
    await this.activityLogRepository.create({
      userId: currentUserId,
      action: 'team_deleted',
      details: `Team ${team.name} deleted`,
    });
  }

  async addMember(data: CreateTeamMemberData, currentUserId: number): Promise<void> {
    const team = await this.findById(data.teamId);
    
    // Verify user has access to the organization
    const organization = await this.organizationRepository.findById(team.organizationId);
    if (!organization || organization.createdBy !== currentUserId) {
      throw new ForbiddenException('Access denied');
    }

    // Check if user is already a member
    const existingMembership = await this.teamMemberRepository.findMembership(data.teamId, data.userId);
    if (existingMembership) {
      throw new ConflictException('User is already a member of this team');
    }

    await this.teamMemberRepository.create(data);

    // Log activity
    await this.activityLogRepository.create({
      userId: currentUserId,
      action: 'team_member_added',
      details: `User ${data.userId} added to team ${team.name}`,
    });
  }

  async removeMember(teamId: number, userId: number, currentUserId: number): Promise<void> {
    const team = await this.findById(teamId);
    
    // Verify user has access to the organization
    const organization = await this.organizationRepository.findById(team.organizationId);
    if (!organization || organization.createdBy !== currentUserId) {
      throw new ForbiddenException('Access denied');
    }

    await this.teamMemberRepository.deleteMembership(teamId, userId);

    // Log activity
    await this.activityLogRepository.create({
      userId: currentUserId,
      action: 'team_member_removed',
      details: `User ${userId} removed from team ${team.name}`,
    });
  }

  async getTeamMembers(teamId: number): Promise<any[]> {
    return this.teamMemberRepository.findByTeamId(teamId);
  }
}