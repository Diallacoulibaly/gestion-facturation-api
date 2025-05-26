import { IsNumber, IsString, IsNotEmpty } from 'class-validator';

export class CreateProduitDto {
  @IsString()
  @IsNotEmpty()
  nomProd: string;
  @IsNotEmpty()
  @IsString()
  desc: string;
  @IsNumber()
  @IsNotEmpty()
  price_unitaire: number;
  @IsNumber()
  tva: number;
}
