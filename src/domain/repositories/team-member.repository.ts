import { TeamMember, CreateTeamMemberData } from '../entities/team-member.entity';

export interface TeamMemberRepository {
  create(data: CreateTeamMemberData): Promise<TeamMember>;
  findByTeamId(teamId: number): Promise<TeamMember[]>;
  findByUserId(userId: number): Promise<TeamMember[]>;
  findMembership(teamId: number, userId: number): Promise<TeamMember | null>;
  deleteMembership(teamId: number, userId: number): Promise<void>;
  delete(id: number): Promise<void>;
}