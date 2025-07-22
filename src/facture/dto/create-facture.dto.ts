import { CreateDetailFactureDto } from 'src/detail-facture/dto/create-detail-facture.dto';
import {
  IsNotEmpty,
  IsNumber,
  IsEnum,
  IsArray,
  ValidateNested,
  IsDate,
  IsOptional,
  IsString,
} from 'class-validator';
import { Type } from 'class-transformer';
export class CreateFactureDto {
  @IsNotEmpty()
  @IsNumber()
  @Type(() => Number)
  clientId: number;

  @IsEnum(['proforma', 'facture', 'payée', 'annulée'], {
    message: 'Statut invalide',
  })
  status?: 'proforma' | 'facture' | 'payée' | 'annulée' = 'proforma';

  @Type(() => Number)
  remise: number;
  @IsString()
  @IsOptional()
  numfacture: string;
  @IsDate()
  @IsOptional()
  @Type(() => Date)
  dateCreation: Date;
  @IsOptional()
  @IsNumber()
  montantHT: number;

  @IsOptional()
  @IsNumber()
  montantTVA: number;

  @IsOptional()
  @IsNumber()
  montantTTC: number;

  @IsOptional()
  @IsNumber()
  montantPaye: number;

  @IsOptional()
  @IsNumber()
  montantRestant: number;
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CreateDetailFactureDto)
  details: CreateDetailFactureDto[];
}
