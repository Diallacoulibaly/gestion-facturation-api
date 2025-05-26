import { PartialType } from '@nestjs/mapped-types';
import { CreateProduitDto } from './create-produit.dto';
import { IsNumber, IsString } from 'class-validator';

export class UpdateProduitDto {
  @IsString()
  nomProd: string;

  @IsString()
  desc: string;
  @IsNumber()
  price_unitaire: number;
  @IsNumber()
  tva: number;
}
