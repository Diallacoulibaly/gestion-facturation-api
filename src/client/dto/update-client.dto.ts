import { IsString, IsEmail } from 'class-validator';

export class UpdateClientDto {
  @IsString()
  nom: string;
  @IsString()
  adresse: string;
  @IsEmail()
  email: string;
  @IsString()
  tel: string;
  // @IsDate()
  // dateIns: Date;
}
