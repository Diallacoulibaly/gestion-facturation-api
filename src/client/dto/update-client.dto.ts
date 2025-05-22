import { PartialType } from '@nestjs/mapped-types';
import { CreateClientDto } from './create-client.dto';
import { IsString, IsEmail, IsDate } from 'class-validator';

export class UpdateClientDto {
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
