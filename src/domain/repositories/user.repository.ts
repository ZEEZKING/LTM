import { User, CreateUserData, UpdateUserData } from '../entities/user.entity';

export interface UserRepository {
  create(data: CreateUserData): Promise<User>;
  findById(id: number): Promise<User | null>;
  findByEmail(email: string): Promise<User | null>;
  findAll(): Promise<User[]>;
  update(id: number, data: UpdateUserData): Promise<User>;
  delete(id: number): Promise<void>;
}