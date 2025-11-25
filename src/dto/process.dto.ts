import { ApiProperty } from '@nestjs/swagger';
import {
  IsObject,
  IsOptional,
  IsString,
  IsNotEmpty,
  ValidateNested,
} from 'class-validator';
import { Type } from 'class-transformer';

export class MetadataDto {
  @ApiProperty({
    description: "Nome del candidato",
    example: "Mario Rossi",
  })
  @IsString()
  @IsNotEmpty()
  name: string;

  @ApiProperty({
    description: "Lista competenze hard dichiarate",
    example: ["Elettronico", "Elettricista", "Automazione"],
  })
  @IsOptional()
  hardSkills?: string[];

  @ApiProperty({
    description: "Lista competenze soft",
    example: ["Comunicazione", "Teamwork"],
  })
  @IsOptional()
  softSkills?: string[];

  @ApiProperty({
    description: "Disponibilità (orari/modalità) del candidato",
    example: ["Full-time", "Ibrido", "Parttime"],
  })
  @IsOptional()
  disponibilita?: string[];

  @ApiProperty({
    description: "Preferenze del candidato",
    example: ["R&D", "Elettrico"],
  })
  @IsOptional()
  preferenze?: string[];

  @ApiProperty({
    description: "Eventuali criticità",
    example: ["Non automonito"],
  })
  @IsOptional()
  criticita?: string[];
}

export class ProcessRequestDto {
  @ApiProperty({
    type: MetadataDto,
    description: "JSON strutturato con i metadati del candidato",
  })
  @IsObject()
  @ValidateNested()
  @Type(() => MetadataDto)
  metadata: MetadataDto;

  @ApiProperty({
    type: "string",
    format: "binary",
    required: true,
    description: "PDF della job offer",
  })
  file: any;
}
