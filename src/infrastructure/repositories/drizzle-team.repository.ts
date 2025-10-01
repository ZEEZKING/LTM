import { Injectable, Inject } from '@nestjs/common';
import { eq } from 'drizzle-orm';
import { NodePgDatabase } from 'drizzle-orm/node-postgres';
import * as schema from '../database/schema';
import { TeamRepository } from '../../domain/repositories/team.repository';
import { Team, CreateTeamData, UpdateTeamData } from '../../domain/entities/team.entity';

@Injectable()
export class DrizzleTeamRepository implements TeamRepository {
  constructor(
    @Inject('DATABASE_CONNECTION')
    private db: NodePgDatabase<typeof schema>,
  ) {}

  async create(data: CreateTeamData): Promise<Team> {
    const [team] = await this.db
      .insert(schema.teams)
      .values({
        name: data.name,
        organizationId: data.organizationId,
      })
      .returning();

    return this.mapToEntity(team);
  }

  async findById(id: number): Promise<Team | null> {
    const team = await this.db
      .select()
      .from(schema.teams)
      .where(eq(schema.teams.id, id))
      .limit(1);

    return team.length > 0 ? this.mapToEntity(team[0]) : null;
  }

  async findByOrganizationId(organizationId: number): Promise<Team[]> {
    const teams = await this.db
      .select()
      .from(schema.teams)
      .where(eq(schema.teams.organizationId, organizationId));

    return teams.map(team => this.mapToEntity(team));
  }

  async findAll(): Promise<Team[]> {
    const teams = await this.db.select().from(schema.teams);
    return teams.map(team => this.mapToEntity(team));
  }

  async update(id: number, data: UpdateTeamData): Promise<Team> {
    const [team] = await this.db
      .update(schema.teams)
      .set({
        ...data,
        updatedAt: new Date(),
      })
      .where(eq(schema.teams.id, id))
      .returning();

    return this.mapToEntity(team);
  }

  async delete(id: number): Promise<void> {
    await this.db.delete(schema.teams).where(eq(schema.teams.id, id));
  }

  private mapToEntity(team: any): Team {
    return {
      id: team.id,
      name: team.name,
      organizationId: team.organizationId,
      createdAt: team.createdAt,
      updatedAt: team.updatedAt,
    };
  }
}