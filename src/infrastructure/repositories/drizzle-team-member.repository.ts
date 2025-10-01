import { Injectable, Inject } from '@nestjs/common';
import { eq, and } from 'drizzle-orm';
import { NodePgDatabase } from 'drizzle-orm/node-postgres';
import * as schema from '../database/schema';
import { TeamMemberRepository } from '../../domain/repositories/team-member.repository';
import { TeamMember, CreateTeamMemberData } from '../../domain/entities/team-member.entity';

@Injectable()
export class DrizzleTeamMemberRepository implements TeamMemberRepository {
  constructor(
    @Inject('DATABASE_CONNECTION')
    private db: NodePgDatabase<typeof schema>,
  ) {}

  async create(data: CreateTeamMemberData): Promise<TeamMember> {
    const [teamMember] = await this.db
      .insert(schema.teamMembers)
      .values({
        teamId: data.teamId,
        userId: data.userId,
      })
      .returning();

    return this.mapToEntity(teamMember);
  }

  async findByTeamId(teamId: number): Promise<TeamMember[]> {
    const teamMembers = await this.db
      .select()
      .from(schema.teamMembers)
      .where(eq(schema.teamMembers.teamId, teamId));

    return teamMembers.map(member => this.mapToEntity(member));
  }

  async findByUserId(userId: number): Promise<TeamMember[]> {
    const teamMembers = await this.db
      .select()
      .from(schema.teamMembers)
      .where(eq(schema.teamMembers.userId, userId));

    return teamMembers.map(member => this.mapToEntity(member));
  }

  async findMembership(teamId: number, userId: number): Promise<TeamMember | null> {
    const teamMember = await this.db
      .select()
      .from(schema.teamMembers)
      .where(and(
        eq(schema.teamMembers.teamId, teamId),
        eq(schema.teamMembers.userId, userId)
      ))
      .limit(1);

    return teamMember.length > 0 ? this.mapToEntity(teamMember[0]) : null;
  }

  async deleteMembership(teamId: number, userId: number): Promise<void> {
    await this.db
      .delete(schema.teamMembers)
      .where(and(
        eq(schema.teamMembers.teamId, teamId),
        eq(schema.teamMembers.userId, userId)
      ));
  }

  async delete(id: number): Promise<void> {
    await this.db.delete(schema.teamMembers).where(eq(schema.teamMembers.id, id));
  }

  private mapToEntity(teamMember: any): TeamMember {
    return {
      id: teamMember.id,
      teamId: teamMember.teamId,
      userId: teamMember.userId,
      joinedAt: teamMember.joinedAt,
    };
  }
}