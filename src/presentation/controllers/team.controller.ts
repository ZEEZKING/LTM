import { Controller, Get, Post, Put, Delete, Param, Body, ParseIntPipe, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth } from '@nestjs/swagger';
import { TeamService } from '../../application/services/team.service';
import { CreateTeamDto, UpdateTeamDto, AddTeamMemberDto, TeamResponseDto } from '../dto';
import { JwtAuthGuard } from '../guards';
import { CurrentUser } from '../decorators';
import { User } from '../../domain/entities/user.entity';

@ApiTags('Teams')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('teams')
export class TeamController {
  constructor(private teamService: TeamService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new team' })
  @ApiResponse({ status: 201, description: 'Team created successfully', type: TeamResponseDto })
  async create(
    @Body() createTeamDto: CreateTeamDto,
    @CurrentUser() user: User,
  ): Promise<TeamResponseDto> {
    return this.teamService.create(createTeamDto, user.id);
  }

  @Get()
  @ApiOperation({ summary: 'Get all teams' })
  @ApiResponse({ status: 200, description: 'Teams retrieved successfully', type: [TeamResponseDto] })
  async findAll(): Promise<TeamResponseDto[]> {
    return this.teamService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get team by ID' })
  @ApiResponse({ status: 200, description: 'Team retrieved successfully', type: TeamResponseDto })
  @ApiResponse({ status: 404, description: 'Team not found' })
  async findById(@Param('id', ParseIntPipe) id: number): Promise<TeamResponseDto> {
    return this.teamService.findById(id);
  }

  @Get('organization/:organizationId')
  @ApiOperation({ summary: 'Get teams by organization ID' })
  @ApiResponse({ status: 200, description: 'Teams retrieved successfully', type: [TeamResponseDto] })
  async findByOrganizationId(@Param('organizationId', ParseIntPipe) organizationId: number): Promise<TeamResponseDto[]> {
    return this.teamService.findByOrganizationId(organizationId);
  }

  @Put(':id')
  @ApiOperation({ summary: 'Update team' })
  @ApiResponse({ status: 200, description: 'Team updated successfully', type: TeamResponseDto })
  @ApiResponse({ status: 404, description: 'Team not found' })
  @ApiResponse({ status: 403, description: 'Access denied' })
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateTeamDto: UpdateTeamDto,
    @CurrentUser() user: User,
  ): Promise<TeamResponseDto> {
    return this.teamService.update(id, updateTeamDto, user.id);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete team' })
  @ApiResponse({ status: 200, description: 'Team deleted successfully' })
  @ApiResponse({ status: 404, description: 'Team not found' })
  @ApiResponse({ status: 403, description: 'Access denied' })
  async delete(
    @Param('id', ParseIntPipe) id: number,
    @CurrentUser() user: User,
  ): Promise<void> {
    return this.teamService.delete(id, user.id);
  }

  @Post('members')
  @ApiOperation({ summary: 'Add member to team' })
  @ApiResponse({ status: 201, description: 'Member added successfully' })
  @ApiResponse({ status: 403, description: 'Access denied' })
  @ApiResponse({ status: 409, description: 'User is already a member of this team' })
  async addMember(
    @Body() addTeamMemberDto: AddTeamMemberDto,
    @CurrentUser() user: User,
  ): Promise<void> {
    return this.teamService.addMember(addTeamMemberDto, user.id);
  }

  @Delete(':teamId/members/:userId')
  @ApiOperation({ summary: 'Remove member from team' })
  @ApiResponse({ status: 200, description: 'Member removed successfully' })
  @ApiResponse({ status: 403, description: 'Access denied' })
  async removeMember(
    @Param('teamId', ParseIntPipe) teamId: number,
    @Param('userId', ParseIntPipe) userId: number,
    @CurrentUser() user: User,
  ): Promise<void> {
    return this.teamService.removeMember(teamId, userId, user.id);
  }

  @Get(':id/members')
  @ApiOperation({ summary: 'Get team members' })
  @ApiResponse({ status: 200, description: 'Team members retrieved successfully' })
  async getTeamMembers(@Param('id', ParseIntPipe) id: number): Promise<any[]> {
    return this.teamService.getTeamMembers(id);
  }
}