import { IsNumber, IsString, IsNotEmpty, IsOptional } from 'class-validator';

export class CreateProduitDto {
  @IsString()
  @IsNotEmpty()
  nomProd: string;
  @IsOptional()
  @IsString()
  desc: string;
  @IsNumber()
  @IsNotEmpty()
  price_unitaire: number;
  @IsNumber()
  tva: number;
}
