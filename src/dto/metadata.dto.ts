import { IsNotEmpty, IsOptional, IsString } from "class-validator";
import { ApiPropertyOptional } from "@nestjs/swagger";

export class MetadataDto {
  @ApiPropertyOptional({ description: "First name", example: "Mattia" })
  @IsOptional()
  @IsString()
  first_name?: string;

  @ApiPropertyOptional({ description: "Last name", example: "Zarrelli" })
  @IsOptional()
  @IsString()
  last_name?: string;

  @ApiPropertyOptional({
    description: "Phone number",
    example: "+393334445555",
  })
  @IsOptional()
  @IsString()
  telefono?: string;

  @ApiPropertyOptional({ description: "City", example: "Pieve di cento" })
  @IsOptional()
  @IsString()
  città?: string;

  @ApiPropertyOptional({ description: "Province", example: "BO - Bologna" })
  @IsOptional()
  @IsString()
  provincia?: string;

  @ApiPropertyOptional({ description: "Date of birth", example: "29/03/1969" })
  @IsOptional()
  @IsString()
  data_nascita?: string;

  @ApiPropertyOptional({
    description: "Years of experience",
    example: "più di 20 anni",
  })
  @IsOptional()
  @IsString()
  anni_esperienza?: string;

  @ApiPropertyOptional({
    description: "Skills",
    example:
      "Quadri BT; Quadri MT; Cabine MT/BT; Sottostazioni elettriche; Rete elettrica; Impianti TVCC; Impianti elettrostrumentali; Fotovoltaico industriale",
  })
  @IsOptional()
  @IsString()
  competenze?: string;
}
