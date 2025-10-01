import { Injectable, Inject } from '@nestjs/common';
import { eq } from 'drizzle-orm';
import { NodePgDatabase } from 'drizzle-orm/node-postgres';
import * as schema from '../database/schema';
import { OrganizationRepository } from '../../domain/repositories/organization.repository';
import { Organization, CreateOrganizationData, UpdateOrganizationData } from '../../domain/entities/organization.entity';

@Injectable()
export class DrizzleOrganizationRepository implements OrganizationRepository {
  constructor(
    @Inject('DATABASE_CONNECTION')
    private db: NodePgDatabase<typeof schema>,
  ) {}

  async create(data: CreateOrganizationData): Promise<Organization> {
    const [organization] = await this.db
      .insert(schema.organizations)
      .values({
        name: data.name,
        createdBy: data.createdBy,
      })
      .returning();

    return this.mapToEntity(organization);
  }

  async findById(id: number): Promise<Organization | null> {
    const organization = await this.db
      .select()
      .from(schema.organizations)
      .where(eq(schema.organizations.id, id))
      .limit(1);

    return organization.length > 0 ? this.mapToEntity(organization[0]) : null;
  }

  async findByCreatedBy(createdBy: number): Promise<Organization[]> {
    const organizations = await this.db
      .select()
      .from(schema.organizations)
      .where(eq(schema.organizations.createdBy, createdBy));

    return organizations.map(org => this.mapToEntity(org));
  }

  async findAll(): Promise<Organization[]> {
    const organizations = await this.db.select().from(schema.organizations);
    return organizations.map(org => this.mapToEntity(org));
  }

  async update(id: number, data: UpdateOrganizationData): Promise<Organization> {
    const [organization] = await this.db
      .update(schema.organizations)
      .set({
        ...data,
        updatedAt: new Date(),
      })
      .where(eq(schema.organizations.id, id))
      .returning();

    return this.mapToEntity(organization);
  }

  async delete(id: number): Promise<void> {
    await this.db.delete(schema.organizations).where(eq(schema.organizations.id, id));
  }

  private mapToEntity(organization: any): Organization {
    return {
      id: organization.id,
      name: organization.name,
      createdBy: organization.createdBy,
      createdAt: organization.createdAt,
      updatedAt: organization.updatedAt,
    };
  }
}