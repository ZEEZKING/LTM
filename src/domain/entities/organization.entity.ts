export interface Organization {
  id: number;
  name: string;
  createdBy: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateOrganizationData {
  name: string;
  createdBy: number;
}

export interface UpdateOrganizationData {
  name?: string;
}