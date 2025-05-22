import { IsDate, IsEmail, IsString, isString } from 'class-validator';

export class CreateClientDto {
  @IsString()
  nom: string;
  @IsString()
  adresse: string;
  @IsEmail()
  email: string;
  @IsString()
  tel: string;
  @IsDate()
  dateIns: Date;
}
