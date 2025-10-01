import { IsString, MinLength, IsNumber, IsOptional } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateTeamDto {
  @ApiProperty({ example: 'Development Team' })
  @IsString()
  @MinLength(2)
  name: string;

  @ApiProperty({ example: 1 })
  @IsNumber()
  organizationId: number;
}

export class UpdateTeamDto {
  @ApiProperty({ example: 'Frontend Team', required: false })
  @IsOptional()
  @IsString()
  @MinLength(2)
  name?: string;
}

export class AddTeamMemberDto {
  @ApiProperty({ example: 1 })
  @IsNumber()
  teamId: number;

  @ApiProperty({ example: 2 })
  @IsNumber()
  userId: number;
}

export class TeamResponseDto {
  @ApiProperty()
  id: number;

  @ApiProperty()
  name: string;

  @ApiProperty()
  organizationId: number;

  @ApiProperty()
  createdAt: Date;

  @ApiProperty()
  updatedAt: Date;
}