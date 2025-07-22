import { IsNumber, IsNotEmpty, IsArray, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';

class LigneTestDto {
  @IsNumber()
  @Type(() => Number)
  produitId: number;

  @IsNumber()
  @Type(() => Number)
  qte: number;
}

export class TestFactureDto {
  @IsNotEmpty()
  @IsNumber()
  @Type(() => Number)
  clientId: number;

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => LigneTestDto)
  details: LigneTestDto[];
}
