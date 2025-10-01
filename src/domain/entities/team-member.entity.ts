export interface TeamMember {
  id: number;
  teamId: number;
  userId: number;
  joinedAt: Date;
}

export interface CreateTeamMemberData {
  teamId: number;
  userId: number;
}