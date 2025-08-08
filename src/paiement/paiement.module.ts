import { Module } from '@nestjs/common';
import { PaiementService } from './paiement.service';
import { PaiementController } from './paiement.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Paiement } from 'src/@commands/entities/paiement.entity';
import { Facture } from 'src/@commands/entities/facture.entity';
import { Client } from 'src/@commands/entities/clients.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Paiement, Facture, Client])],
  controllers: [PaiementController],
  providers: [PaiementService],
})
export class PaiementModule {}
