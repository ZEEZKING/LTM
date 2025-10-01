import { Organization, CreateOrganizationData, UpdateOrganizationData } from '../entities/organization.entity';

export interface OrganizationRepository {
  create(data: CreateOrganizationData): Promise<Organization>;
  findById(id: number): Promise<Organization | null>;
  findByCreatedBy(createdBy: number): Promise<Organization[]>;
  findAll(): Promise<Organization[]>;
  update(id: number, data: UpdateOrganizationData): Promise<Organization>;
  delete(id: number): Promise<void>;
}