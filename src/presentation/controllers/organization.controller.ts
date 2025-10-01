import { Controller, Get, Post, Put, Delete, Param, Body, ParseIntPipe, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth } from '@nestjs/swagger';
import { OrganizationService } from '../../application/services/organization.service';
import { CreateOrganizationDto, UpdateOrganizationDto, OrganizationResponseDto } from '../dto';
import { JwtAuthGuard } from '../guards';
import { CurrentUser } from '../decorators';
import { User } from '../../domain/entities/user.entity';

@ApiTags('Organizations')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('organizations')
export class OrganizationController {
  constructor(private organizationService: OrganizationService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new organization' })
  @ApiResponse({ status: 201, description: 'Organization created successfully', type: OrganizationResponseDto })
  async create(
    @Body() createOrganizationDto: CreateOrganizationDto,
    @CurrentUser() user: User,
  ): Promise<OrganizationResponseDto> {
    return this.organizationService.create({
      ...createOrganizationDto,
      createdBy: user.id,
    }, user.id);
  }

  @Get()
  @ApiOperation({ summary: 'Get all organizations' })
  @ApiResponse({ status: 200, description: 'Organizations retrieved successfully', type: [OrganizationResponseDto] })
  async findAll(): Promise<OrganizationResponseDto[]> {
    return this.organizationService.findAll();
  }

  @Get('my')
  @ApiOperation({ summary: 'Get organizations created by current user' })
  @ApiResponse({ status: 200, description: 'Organizations retrieved successfully', type: [OrganizationResponseDto] })
  async findByCreatedBy(@CurrentUser() user: User): Promise<OrganizationResponseDto[]> {
    return this.organizationService.findByCreatedBy(user.id);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get organization by ID' })
  @ApiResponse({ status: 200, description: 'Organization retrieved successfully', type: OrganizationResponseDto })
  @ApiResponse({ status: 404, description: 'Organization not found' })
  @ApiResponse({ status: 403, description: 'Access denied' })
  async findById(
    @Param('id', ParseIntPipe) id: number,
    @CurrentUser() user: User,
  ): Promise<OrganizationResponseDto> {
    return this.organizationService.findById(id, user.id);
  }

  @Put(':id')
  @ApiOperation({ summary: 'Update organization' })
  @ApiResponse({ status: 200, description: 'Organization updated successfully', type: OrganizationResponseDto })
  @ApiResponse({ status: 404, description: 'Organization not found' })
  @ApiResponse({ status: 403, description: 'Access denied' })
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateOrganizationDto: UpdateOrganizationDto,
    @CurrentUser() user: User,
  ): Promise<OrganizationResponseDto> {
    return this.organizationService.update(id, updateOrganizationDto, user.id);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete organization' })
  @ApiResponse({ status: 200, description: 'Organization deleted successfully' })
  @ApiResponse({ status: 404, description: 'Organization not found' })
  @ApiResponse({ status: 403, description: 'Access denied' })
  async delete(
    @Param('id', ParseIntPipe) id: number,
    @CurrentUser() user: User,
  ): Promise<void> {
    return this.organizationService.delete(id, user.id);
  }
}