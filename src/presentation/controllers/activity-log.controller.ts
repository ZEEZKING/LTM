import { Controller, Get, Param, ParseIntPipe, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth } from '@nestjs/swagger';
import { ActivityLogService } from '../../application/services/activity-log.service';
import { JwtAuthGuard } from '../guards';

@ApiTags('Activity Logs')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('activity-logs')
export class ActivityLogController {
  constructor(private activityLogService: ActivityLogService) {}

  @Get()
  @ApiOperation({ summary: 'Get all activity logs' })
  @ApiResponse({ status: 200, description: 'Activity logs retrieved successfully' })
  async findAll() {
    return this.activityLogService.findAll();
  }

  @Get('user/:userId')
  @ApiOperation({ summary: 'Get activity logs by user ID' })
  @ApiResponse({ status: 200, description: 'Activity logs retrieved successfully' })
  async findByUserId(@Param('userId', ParseIntPipe) userId: number) {
    return this.activityLogService.findByUserId(userId);
  }
}