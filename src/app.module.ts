import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { DatabaseModule } from './infrastructure/database/database.module';
import {
  AuthModule,
  UserModule,
  OrganizationModule,
  TeamModule,
  TaskModule,
  ActivityLogModule,
} from './infrastructure/modules';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    DatabaseModule,
    AuthModule,
    UserModule,
    OrganizationModule,
    TeamModule,
    TaskModule,
    ActivityLogModule,
  ],
})
export class AppModule {}