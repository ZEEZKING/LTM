import { Team, CreateTeamData, UpdateTeamData } from '../entities/team.entity';

export interface TeamRepository {
  create(data: CreateTeamData): Promise<Team>;
  findById(id: number): Promise<Team | null>;
  findByOrganizationId(organizationId: number): Promise<Team[]>;
  findAll(): Promise<Team[]>;
  update(id: number, data: UpdateTeamData): Promise<Team>;
  delete(id: number): Promise<void>;
}