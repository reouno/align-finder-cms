import { ApiProperty } from '@nestjs/swagger';
import {
  IsString,
  IsOptional,
  IsArray,
  IsEnum,
  IsObject,
} from 'class-validator';
import { Status } from '@prisma/client';

export class CreateArticleDto {
  @ApiProperty({ example: 'how-to-find-the-best-orthodontist' })
  @IsString()
  slug: string;

  @ApiProperty({ example: 'How to Find the Best Orthodontist' })
  @IsString()
  title: string;

  @ApiProperty({
    example: { type: 'doc', content: [] },
    description: 'TipTap JSON content',
  })
  @IsObject()
  bodyJson: any;

  @ApiProperty({ required: false, example: 'https://example.com/cover.jpg' })
  @IsOptional()
  @IsString()
  coverUrl?: string;

  @ApiProperty({ required: false, example: ['orthodontics', 'dental'] })
  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  tags?: string[];

  @ApiProperty({ enum: Status, required: false, default: Status.DRAFT })
  @IsOptional()
  @IsEnum(Status)
  status?: Status;
}
