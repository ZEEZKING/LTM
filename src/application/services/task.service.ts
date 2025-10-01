import { Injectable, Inject, NotFoundException, ForbiddenException, ConflictException } from '@nestjs/common';
import { TaskRepository } from '../../domain/repositories/task.repository';
import { TeamRepository } from '../../domain/repositories/team.repository';
import { OrganizationRepository } from '../../domain/repositories/organization.repository';
import { TeamMemberRepository } from '../../domain/repositories/team-member.repository';
import { Task, CreateTaskData, UpdateTaskData, TaskStatus } from '../../domain/entities/task.entity';
import { ActivityLogRepository } from '../../domain/repositories/activity-log.repository';

@Injectable()
export class TaskService {
  constructor(
    @Inject('TaskRepository') private taskRepository: TaskRepository,
    @Inject('TeamRepository') private teamRepository: TeamRepository,
    @Inject('OrganizationRepository') private organizationRepository: OrganizationRepository,
    @Inject('TeamMemberRepository') private teamMemberRepository: TeamMemberRepository,
    @Inject('ActivityLogRepository') private activityLogRepository: ActivityLogRepository,
  ) {}

  async create(data: CreateTaskData, currentUserId: number): Promise<Task> {
    // Verify team exists and user has access
    const team = await this.teamRepository.findById(data.teamId);
    if (!team) {
      throw new NotFoundException('Team not found');
    }

    const organization = await this.organizationRepository.findById(team.organizationId);
    if (!organization || organization.createdBy !== currentUserId) {
      throw new ForbiddenException('Access denied');
    }

    // If assigning to a user, verify they are a team member
    if (data.assignedToUserId) {
      const membership = await this.teamMemberRepository.findMembership(data.teamId, data.assignedToUserId);
      if (!membership) {
        throw new ConflictException('Cannot assign task to non-team member');
      }
    }

    const task = await this.taskRepository.create(data);

    // Log activity
    await this.activityLogRepository.create({
      userId: currentUserId,
      action: 'task_created',
      details: `Task ${task.title} created in team ${team.name}`,
    });

    return task;
  }

  async findById(id: number, currentUserId: number): Promise<Task> {
    const task = await this.taskRepository.findById(id);
    if (!task) {
      throw new NotFoundException('Task not found');
    }

    // Verify user has access to the team
    const team = await this.teamRepository.findById(task.teamId);
    const organization = await this.organizationRepository.findById(team.organizationId);
    
    // Check if user is organization creator or team member
    const isOrgCreator = organization.createdBy === currentUserId;
    const isTeamMember = await this.teamMemberRepository.findMembership(task.teamId, currentUserId);

    if (!isOrgCreator && !isTeamMember) {
      throw new ForbiddenException('Access denied');
    }

    return task;
  }

  async findByTeamId(teamId: number, currentUserId: number): Promise<Task[]> {
    // Verify team exists and user has access
    const team = await this.teamRepository.findById(teamId);
    if (!team) {
      throw new NotFoundException('Team not found');
    }

    const organization = await this.organizationRepository.findById(team.organizationId);
    const isOrgCreator = organization.createdBy === currentUserId;
    const isTeamMember = await this.teamMemberRepository.findMembership(teamId, currentUserId);

    if (!isOrgCreator && !isTeamMember) {
      throw new ForbiddenException('Access denied');
    }

    return this.taskRepository.findByTeamId(teamId);
  }

  async findByAssignedUserId(userId: number): Promise<Task[]> {
    return this.taskRepository.findByAssignedUserId(userId);
  }

  async findAll(): Promise<Task[]> {
    return this.taskRepository.findAll();
  }

  async update(id: number, data: UpdateTaskData, currentUserId: number): Promise<Task> {
    const task = await this.findById(id, currentUserId);
    
    const updatedTask = await this.taskRepository.update(id, data);

    // Log activity
    await this.activityLogRepository.create({
      userId: currentUserId,
      action: 'task_updated',
      details: `Task ${updatedTask.title} updated`,
    });

    return updatedTask;
  }

  async delete(id: number, currentUserId: number): Promise<void> {
    const task = await this.findById(id, currentUserId);
    
    await this.taskRepository.delete(id);

    // Log activity
    await this.activityLogRepository.create({
      userId: currentUserId,
      action: 'task_deleted',
      details: `Task ${task.title} deleted`,
    });
  }

  async updateStatus(id: number, status: TaskStatus, currentUserId: number): Promise<Task> {
    const task = await this.findById(id, currentUserId);
    
    const updatedTask = await this.taskRepository.update(id, { status });

    // Log activity
    await this.activityLogRepository.create({
      userId: currentUserId,
      action: 'task_status_updated',
      details: `Task ${updatedTask.title} status changed to ${status}`,
    });

    return updatedTask;
  }
}