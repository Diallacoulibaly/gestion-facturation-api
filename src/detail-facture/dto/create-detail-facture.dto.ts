import { IsNotEmpty, IsNumber, Min, Max, IsOptional } from 'class-validator';
import { Type } from 'class-transformer';
export class CreateDetailFactureDto {
  @IsNotEmpty()
  @IsNumber()
  @Type(() => Number)
  produitId: number;
  @IsOptional()
  @IsNumber()
  @Type(() => Number)
  price: number;
  @IsNotEmpty()
  @IsNumber()
  @Min(1)
  @Type(() => Number)
  qte: number;

  @IsOptional()
  @IsNumber()
  @Type(() => Number)
  montantHT: number;
  // @Type(() => Number)
  // montantRemise: number;
  // @Type(() => Number)
  // tauxRemise: number;

  @IsOptional()
  @IsNumber()
  @Type(() => Number)
  tva: number;

  @IsOptional()
  @IsNumber()
  @Type(() => Number)
  montantTTC: number;
}
