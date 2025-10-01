import { Module } from '@nestjs/common';
import { UserController } from '../../presentation/controllers/user.controller';
import { UserService } from '../../application/services/user.service';
import { DrizzleUserRepository } from '../repositories/drizzle-user.repository';

@Module({
  controllers: [UserController],
  providers: [
    UserService,
    DrizzleUserRepository,
    {
      provide: 'UserRepository',
      useClass: DrizzleUserRepository,
    },
  ],
})
export class UserModule {}