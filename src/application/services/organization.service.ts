import { Injectable, Inject, NotFoundException, ForbiddenException } from '@nestjs/common';
import { OrganizationRepository } from '../../domain/repositories/organization.repository';
import { TeamRepository } from '../../domain/repositories/team.repository';
import { Organization, CreateOrganizationData, UpdateOrganizationData } from '../../domain/entities/organization.entity';
import { ActivityLogRepository } from '../../domain/repositories/activity-log.repository';

@Injectable()
export class OrganizationService {
  constructor(
    @Inject('OrganizationRepository') private organizationRepository: OrganizationRepository,
    @Inject('TeamRepository') private teamRepository: TeamRepository,
    @Inject('ActivityLogRepository') private activityLogRepository: ActivityLogRepository,
  ) {}

  async create(data: CreateOrganizationData, currentUserId: number): Promise<Organization> {
    const organization = await this.organizationRepository.create(data);

    // Log activity
    await this.activityLogRepository.create({
      userId: currentUserId,
      action: 'organization_created',
      details: `Organization ${organization.name} created`,
    });

    return organization;
  }

  async findById(id: number, currentUserId: number): Promise<Organization> {
    const organization = await this.organizationRepository.findById(id);
    if (!organization) {
      throw new NotFoundException('Organization not found');
    }

    // Check if user is the creator or has access
    if (organization.createdBy !== currentUserId) {
      throw new ForbiddenException('Access denied');
    }

    return organization;
  }

  async findByCreatedBy(createdBy: number): Promise<Organization[]> {
    return this.organizationRepository.findByCreatedBy(createdBy);
  }

  async findAll(): Promise<Organization[]> {
    return this.organizationRepository.findAll();
  }

  async update(id: number, data: UpdateOrganizationData, currentUserId: number): Promise<Organization> {
    const organization = await this.findById(id, currentUserId);
    
    const updatedOrganization = await this.organizationRepository.update(id, data);

    // Log activity
    await this.activityLogRepository.create({
      userId: currentUserId,
      action: 'organization_updated',
      details: `Organization ${updatedOrganization.name} updated`,
    });

    return updatedOrganization;
  }

  async delete(id: number, currentUserId: number): Promise<void> {
    const organization = await this.findById(id, currentUserId);
    
    // Delete all teams first
    const teams = await this.teamRepository.findByOrganizationId(id);
    for (const team of teams) {
      await this.teamRepository.delete(team.id);
    }

    await this.organizationRepository.delete(id);

    // Log activity
    await this.activityLogRepository.create({
      userId: currentUserId,
      action: 'organization_deleted',
      details: `Organization ${organization.name} deleted`,
    });
  }
}