import { IsDate, IsEmail, IsString, IsOptional } from 'class-validator';

export class CreateClientDto {
  @IsString()
  nom: string;
  @IsOptional()
  @IsString()
  adresse?: string;
  @IsOptional()
  @IsEmail()
  email?: string;
  @IsOptional()
  @IsString()
  tel?: string;
  @IsDate()
  dateIns: Date;
}
