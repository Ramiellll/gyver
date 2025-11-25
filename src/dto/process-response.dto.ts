import { ApiProperty } from '@nestjs/swagger';

class EstrattiCandidato {
  @ApiProperty({ type: [String] }) hard_skills: string[];
  @ApiProperty({ type: [String] }) soft_skills: string[];
  @ApiProperty({ type: [String] }) disponibilita: string[];
  @ApiProperty({ type: [String] }) preferenze: string[];
  @ApiProperty({ type: [String] }) criticita: string[];
}

class EstrattiJobOffer {
  @ApiProperty({ type: [String] }) hard_skills: string[];
  @ApiProperty({ type: [String] }) soft_skills: string[];
  @ApiProperty({ type: [String] }) requisiti: string[];
  @ApiProperty({ type: [String] }) criticita: string[];
}

class EstrattiDto {
  @ApiProperty({ type: EstrattiCandidato }) candidato: EstrattiCandidato;
  @ApiProperty({ type: EstrattiJobOffer }) job_offer: EstrattiJobOffer;
}

class MiniProfilo {
  @ApiProperty() candidato: string;
  @ApiProperty() job_offer: string;
}

export class ProcessResponseDto {
  @ApiProperty({ example: 85 })
  match_score: number;

  @ApiProperty({
    example: 'Il candidato copre bene le richieste principali...',
  })
  reasoning: string;

  @ApiProperty({ type: EstrattiDto })
  estratti: EstrattiDto;

  @ApiProperty({ type: MiniProfilo })
  mini_profilo: MiniProfilo;
}
