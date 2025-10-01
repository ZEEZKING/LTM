import { IsString, MinLength, IsOptional } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateOrganizationDto {
  @ApiProperty({ example: 'Acme Corporation' })
  @IsString()
  @MinLength(2)
  name: string;
}

export class UpdateOrganizationDto {
  @ApiProperty({ example: 'Acme Corporation Inc.', required: false })
  @IsOptional()
  @IsString()
  @MinLength(2)
  name?: string;
}

export class OrganizationResponseDto {
  @ApiProperty()
  id: number;

  @ApiProperty()
  name: string;

  @ApiProperty()
  createdBy: number;

  @ApiProperty()
  createdAt: Date;

  @ApiProperty()
  updatedAt: Date;
}