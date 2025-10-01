import { Test, TestingModule } from '@nestjs/testing';
import { JwtService } from '@nestjs/jwt';
import { ConflictException, UnauthorizedException } from '@nestjs/common';
import * as bcrypt from 'bcryptjs';
import { AuthService } from './auth.service';
import { UserRepository } from '../../domain/repositories/user.repository';
import { ActivityLogRepository } from '../../domain/repositories/activity-log.repository';
import { UserRole } from '../../domain/entities/user.entity';

describe('AuthService', () => {
  let service: AuthService;
  let userRepository: jest.Mocked<UserRepository>;
  let activityLogRepository: jest.Mocked<ActivityLogRepository>;
  let jwtService: jest.Mocked<JwtService>;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        AuthService,
        {
          provide: 'UserRepository',
          useValue: {
            create: jest.fn(),
            findByEmail: jest.fn(),
            findById: jest.fn(),
          },
        },
        {
          provide: 'ActivityLogRepository',
          useValue: {
            create: jest.fn(),
          },
        },
        {
          provide: JwtService,
          useValue: {
            sign: jest.fn(),
          },
        },
      ],
    }).compile();

    service = module.get<AuthService>(AuthService);
    userRepository = module.get('UserRepository');
    activityLogRepository = module.get('ActivityLogRepository');
    jwtService = module.get(JwtService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('register', () => {
    it('should register a new user successfully', async () => {
      const userData = {
        name: 'John Doe',
        email: 'john@example.com',
        password: 'password123',
        role: UserRole.MEMBER,
      };

      const hashedPassword = 'hashed-password';
      const createdUser = {
        id: 1,
        name: userData.name,
        email: userData.email,
        passwordHash: hashedPassword,
        role: userData.role,
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      userRepository.findByEmail.mockResolvedValue(null);
      userRepository.create.mockResolvedValue(createdUser);
      activityLogRepository.create.mockResolvedValue({
        id: 1,
        userId: 1,
        action: 'user_registered',
        details: 'User John Doe registered',
        timestamp: new Date(),
      });
      jwtService.sign.mockReturnValue('jwt-token');

      const result = await service.register(userData);

      expect(userRepository.findByEmail).toHaveBeenCalledWith(userData.email);
      expect(userRepository.create).toHaveBeenCalled();
      expect(activityLogRepository.create).toHaveBeenCalled();
      expect(jwtService.sign).toHaveBeenCalled();
      expect(result.user.email).toBe(userData.email);
      expect(result.accessToken).toBe('jwt-token');
    });

    it('should throw ConflictException if user already exists', async () => {
      const userData = {
        name: 'John Doe',
        email: 'john@example.com',
        password: 'password123',
      };

      const existingUser = {
        id: 1,
        name: 'Existing User',
        email: userData.email,
        passwordHash: 'hash',
        role: UserRole.MEMBER,
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      userRepository.findByEmail.mockResolvedValue(existingUser);

      await expect(service.register(userData)).rejects.toThrow(ConflictException);
    });
  });

  describe('login', () => {
    it('should login user successfully', async () => {
      const credentials = {
        email: 'john@example.com',
        password: 'password123',
      };

      const user = {
        id: 1,
        name: 'John Doe',
        email: credentials.email,
        passwordHash: 'hashed-password',
        role: UserRole.MEMBER,
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      userRepository.findByEmail.mockResolvedValue(user);
      activityLogRepository.create.mockResolvedValue({
        id: 1,
        userId: 1,
        action: 'user_logged_in',
        details: 'User John Doe logged in',
        timestamp: new Date(),
      });
      jwtService.sign.mockReturnValue('jwt-token');

      // Mock bcrypt.compare to return true
      jest.spyOn(bcrypt, 'compare').mockResolvedValue(true as never);

      const result = await service.login(credentials);

      expect(userRepository.findByEmail).toHaveBeenCalledWith(credentials.email);
      expect(activityLogRepository.create).toHaveBeenCalled();
      expect(jwtService.sign).toHaveBeenCalled();
      expect(result.user.email).toBe(credentials.email);
      expect(result.accessToken).toBe('jwt-token');
    });

    it('should throw UnauthorizedException for invalid credentials', async () => {
      const credentials = {
        email: 'john@example.com',
        password: 'wrong-password',
      };

      userRepository.findByEmail.mockResolvedValue(null);

      await expect(service.login(credentials)).rejects.toThrow(UnauthorizedException);
    });
  });
});