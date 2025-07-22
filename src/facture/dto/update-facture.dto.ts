import { PartialType } from '@nestjs/mapped-types';
import { CreateFactureDto } from './create-facture.dto';
import { UpdateDetailFactureDto } from 'src/detail-facture/dto/update-detail-facture.dto';
import {
  IsDate,
  IsEmail,
  IsString,
  IsOptional,
  IsNumber,
  ValidateNested,
  isNumber,
} from 'class-validator';

import { Type } from 'class-transformer';

export class UpdateFactureDto {
  @IsOptional()
  @IsNumber()
  montantPaye?: number;

  @IsOptional()
  @IsString()
  status?: 'proforma' | 'facture' | 'payée' | 'annulée';

  @IsOptional()
  @IsNumber()
  remise?: number;
  @IsOptional()
  @IsNumber()
  montantTTC?: number;
  @IsOptional()
  @IsNumber()
  montantTVA?: number;
  @IsOptional()
  @IsNumber()
  montantHT?: number;
  @IsOptional()
  @IsNumber()
  montantRestant?: number;
  @Type(() => Number)
  @IsNumber()
  clientId: number;

  @IsOptional()
  @ValidateNested({ each: true })
  @Type(() => UpdateDetailFactureDto)
  details?: UpdateDetailFactureDto[];
}
