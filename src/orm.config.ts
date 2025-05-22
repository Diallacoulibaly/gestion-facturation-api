import { TypeOrmModuleOptions } from '@nestjs/typeorm';
import { User } from './@commands/entities/user.entity';
import { Produit } from './@commands/entities/produits.entity';
import { Client } from './@commands/entities/clients.entity';
import { Facture } from './@commands/entities/facture.entity';
import { DetailFacture } from './@commands/entities/detailFacture.entity';
import { Paiement } from './@commands/entities/paiement.entity';

export const config: TypeOrmModuleOptions = {
  type: 'postgres',
  username: 'postgres',
  password: 'postgres',
  port: 5432,
  host: 'localhost',
  database: 'gest_db',
  synchronize: true,
  entities: [User, Client, Produit, Facture, DetailFacture, Paiement],
};
