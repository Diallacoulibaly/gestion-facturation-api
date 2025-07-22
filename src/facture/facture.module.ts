import { Module } from '@nestjs/common';
import { FactureService } from './facture.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Facture } from 'src/@commands/entities/facture.entity';
import { FactureController } from './facture.controller';
import { Client } from 'src/@commands/entities/clients.entity';
import { DetailFacture } from 'src/@commands/entities/detailFacture.entity';
import { Produit } from 'src/@commands/entities/produits.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([Facture, Client, DetailFacture, Produit]),
  ],
  controllers: [FactureController],
  providers: [FactureService],
})
export class FactureModule {}
