import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { PassportModule } from '@nestjs/passport';
import { AuthController } from '../../presentation/controllers/auth.controller';
import { AuthService } from '../../application/services/auth.service';
import { UserService } from '../../application/services/user.service';
import { ActivityLogService } from '../../application/services/activity-log.service';
import { DrizzleUserRepository } from '../repositories/drizzle-user.repository';
import { DrizzleActivityLogRepository } from '../repositories/drizzle-activity-log.repository';
import { JwtStrategy } from '../config/jwt.strategy';

@Module({
  imports: [
    PassportModule,
    JwtModule.registerAsync({
      imports: [ConfigModule],
      useFactory: async (configService: ConfigService) => ({
        secret: configService.get('JWT_SECRET', 'your-secret-key'),
        signOptions: { expiresIn: '24h' },
      }),
      inject: [ConfigService],
    }),
  ],
  controllers: [AuthController],
  providers: [
    AuthService,
    UserService,
    ActivityLogService,
    DrizzleUserRepository,
    DrizzleActivityLogRepository,
    JwtStrategy,
    {
      provide: 'UserRepository',
      useClass: DrizzleUserRepository,
    },
    {
      provide: 'ActivityLogRepository',
      useClass: DrizzleActivityLogRepository,
    },
  ],
  exports: [AuthService, JwtStrategy],
})
export class AuthModule {}