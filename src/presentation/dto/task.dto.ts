import { IsString, MinLength, IsNumber, IsOptional, IsEnum } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { TaskStatus } from '../../domain/entities/task.entity';

export class CreateTaskDto {
  @ApiProperty({ example: 'Implement user authentication' })
  @IsString()
  @MinLength(2)
  title: string;

  @ApiProperty({ example: 'Add JWT-based authentication to the API', required: false })
  @IsOptional()
  @IsString()
  description?: string;

  @ApiProperty({ example: 2, required: false })
  @IsOptional()
  @IsNumber()
  assignedToUserId?: number;

  @ApiProperty({ example: 1 })
  @IsNumber()
  teamId: number;

  @ApiProperty({ example: 'pending', enum: TaskStatus, required: false })
  @IsOptional()
  @IsEnum(TaskStatus)
  status?: TaskStatus;
}

export class UpdateTaskDto {
  @ApiProperty({ example: 'Implement OAuth authentication', required: false })
  @IsOptional()
  @IsString()
  @MinLength(2)
  title?: string;

  @ApiProperty({ example: 'Add OAuth2 integration with Google and GitHub', required: false })
  @IsOptional()
  @IsString()
  description?: string;

  @ApiProperty({ example: 3, required: false })
  @IsOptional()
  @IsNumber()
  assignedToUserId?: number;

  @ApiProperty({ example: 'in_progress', enum: TaskStatus, required: false })
  @IsOptional()
  @IsEnum(TaskStatus)
  status?: TaskStatus;
}

export class UpdateTaskStatusDto {
  @ApiProperty({ example: 'done', enum: TaskStatus })
  @IsEnum(TaskStatus)
  status: TaskStatus;
}

export class TaskResponseDto {
  @ApiProperty()
  id: number;

  @ApiProperty()
  title: string;

  @ApiProperty({ required: false })
  description?: string;

  @ApiProperty({ required: false })
  assignedToUserId?: number;

  @ApiProperty()
  teamId: number;

  @ApiProperty({ enum: TaskStatus })
  status: TaskStatus;

  @ApiProperty()
  createdAt: Date;

  @ApiProperty()
  updatedAt: Date;
}