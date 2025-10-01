export interface Team {
  id: number;
  name: string;
  organizationId: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateTeamData {
  name: string;
  organizationId: number;
}

export interface UpdateTeamData {
  name?: string;
}