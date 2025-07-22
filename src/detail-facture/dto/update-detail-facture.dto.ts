import { PartialType } from '@nestjs/mapped-types';
import { CreateDetailFactureDto } from './create-detail-facture.dto';
import {
  IsDate,
  IsEmail,
  IsString,
  IsOptional,
  IsNumber,
  ValidateNested,
} from 'class-validator';

import { Type } from 'class-transformer';
export class UpdateDetailFactureDto {
  @IsOptional()
  @IsNumber()
  @Type(() => Number)
  id?: number;

  @IsOptional()
  @IsNumber()
  @Type(() => Number)
  price?: number;

  @IsOptional()
  @IsNumber()
  qte?: number;

  // @IsOptional()
  // @IsNumber()
  // tauxRemise?: number;

  @IsOptional()
  @IsNumber()
  tva?: number;
  montantTTC?: number;
  @IsOptional()
  @IsNumber()
  montantTVA?: number;
  @IsOptional()
  @IsNumber()
  montantHT?: number;
  // @IsOptional()
  // @IsNumber()
  // montantRemise?: number;
  @IsOptional()
  @IsNumber()
  produitId?: number;
}
