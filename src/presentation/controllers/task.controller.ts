import { Controller, Get, Post, Put, Delete, Param, Body, ParseIntPipe, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth } from '@nestjs/swagger';
import { TaskService } from '../../application/services/task.service';
import { CreateTaskDto, UpdateTaskDto, UpdateTaskStatusDto, TaskResponseDto } from '../dto';
import { JwtAuthGuard } from '../guards';
import { CurrentUser } from '../decorators';
import { User } from '../../domain/entities/user.entity';

@ApiTags('Tasks')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('tasks')
export class TaskController {
  constructor(private taskService: TaskService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new task' })
  @ApiResponse({ status: 201, description: 'Task created successfully', type: TaskResponseDto })
  async create(
    @Body() createTaskDto: CreateTaskDto,
    @CurrentUser() user: User,
  ): Promise<TaskResponseDto> {
    return this.taskService.create(createTaskDto, user.id);
  }

  @Get()
  @ApiOperation({ summary: 'Get all tasks' })
  @ApiResponse({ status: 200, description: 'Tasks retrieved successfully', type: [TaskResponseDto] })
  async findAll(): Promise<TaskResponseDto[]> {
    return this.taskService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get task by ID' })
  @ApiResponse({ status: 200, description: 'Task retrieved successfully', type: TaskResponseDto })
  @ApiResponse({ status: 404, description: 'Task not found' })
  @ApiResponse({ status: 403, description: 'Access denied' })
  async findById(
    @Param('id', ParseIntPipe) id: number,
    @CurrentUser() user: User,
  ): Promise<TaskResponseDto> {
    return this.taskService.findById(id, user.id);
  }

  @Get('team/:teamId')
  @ApiOperation({ summary: 'Get tasks by team ID' })
  @ApiResponse({ status: 200, description: 'Tasks retrieved successfully', type: [TaskResponseDto] })
  @ApiResponse({ status: 403, description: 'Access denied' })
  async findByTeamId(
    @Param('teamId', ParseIntPipe) teamId: number,
    @CurrentUser() user: User,
  ): Promise<TaskResponseDto[]> {
    return this.taskService.findByTeamId(teamId, user.id);
  }

  @Get('assigned/:userId')
  @ApiOperation({ summary: 'Get tasks assigned to user' })
  @ApiResponse({ status: 200, description: 'Tasks retrieved successfully', type: [TaskResponseDto] })
  async findByAssignedUserId(@Param('userId', ParseIntPipe) userId: number): Promise<TaskResponseDto[]> {
    return this.taskService.findByAssignedUserId(userId);
  }

  @Put(':id')
  @ApiOperation({ summary: 'Update task' })
  @ApiResponse({ status: 200, description: 'Task updated successfully', type: TaskResponseDto })
  @ApiResponse({ status: 404, description: 'Task not found' })
  @ApiResponse({ status: 403, description: 'Access denied' })
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateTaskDto: UpdateTaskDto,
    @CurrentUser() user: User,
  ): Promise<TaskResponseDto> {
    return this.taskService.update(id, updateTaskDto, user.id);
  }

  @Put(':id/status')
  @ApiOperation({ summary: 'Update task status' })
  @ApiResponse({ status: 200, description: 'Task status updated successfully', type: TaskResponseDto })
  @ApiResponse({ status: 404, description: 'Task not found' })
  @ApiResponse({ status: 403, description: 'Access denied' })
  async updateStatus(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateTaskStatusDto: UpdateTaskStatusDto,
    @CurrentUser() user: User,
  ): Promise<TaskResponseDto> {
    return this.taskService.updateStatus(id, updateTaskStatusDto.status, user.id);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete task' })
  @ApiResponse({ status: 200, description: 'Task deleted successfully' })
  @ApiResponse({ status: 404, description: 'Task not found' })
  @ApiResponse({ status: 403, description: 'Access denied' })
  async delete(
    @Param('id', ParseIntPipe) id: number,
    @CurrentUser() user: User,
  ): Promise<void> {
    return this.taskService.delete(id, user.id);
  }
}