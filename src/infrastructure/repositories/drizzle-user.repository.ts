import { Injectable, Inject } from '@nestjs/common';
import { eq } from 'drizzle-orm';
import { NodePgDatabase } from 'drizzle-orm/node-postgres';
import * as schema from '../database/schema';
import { UserRepository } from '../../domain/repositories/user.repository';
import { User, CreateUserData, UpdateUserData, UserRole } from '../../domain/entities/user.entity';

@Injectable()
export class DrizzleUserRepository implements UserRepository {
  constructor(
    @Inject('DATABASE_CONNECTION')
    private db: NodePgDatabase<typeof schema>,
  ) {}

  async create(data: CreateUserData): Promise<User> {
    const [user] = await this.db
      .insert(schema.users)
      .values({
        name: data.name,
        email: data.email,
        passwordHash: data.password, // Password should be pre-hashed by service
        role: data.role || UserRole.MEMBER,
      })
      .returning();

    return this.mapToEntity(user);
  }

  async findById(id: number): Promise<User | null> {
    const user = await this.db
      .select()
      .from(schema.users)
      .where(eq(schema.users.id, id))
      .limit(1);

    return user.length > 0 ? this.mapToEntity(user[0]) : null;
  }

  async findByEmail(email: string): Promise<User | null> {
    const user = await this.db
      .select()
      .from(schema.users)
      .where(eq(schema.users.email, email))
      .limit(1);

    return user.length > 0 ? this.mapToEntity(user[0]) : null;
  }

  async findAll(): Promise<User[]> {
    const users = await this.db.select().from(schema.users);
    return users.map(user => this.mapToEntity(user));
  }

  async update(id: number, data: UpdateUserData): Promise<User> {
    const [user] = await this.db
      .update(schema.users)
      .set({
        ...data,
        updatedAt: new Date(),
      })
      .where(eq(schema.users.id, id))
      .returning();

    return this.mapToEntity(user);
  }

  async delete(id: number): Promise<void> {
    await this.db.delete(schema.users).where(eq(schema.users.id, id));
  }

  private mapToEntity(user: any): User {
    return {
      id: user.id,
      name: user.name,
      email: user.email,
      passwordHash: user.passwordHash,
      role: user.role as UserRole,
      createdAt: user.createdAt,
      updatedAt: user.updatedAt,
    };
  }
}