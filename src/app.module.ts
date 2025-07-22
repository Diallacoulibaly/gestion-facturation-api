import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { config } from './orm.config';

import { Produit } from './@commands/entities/produits.entity';
import { Client } from './@commands/entities/clients.entity';
import { User } from './@commands/entities/user.entity';
import { Facture } from './@commands/entities/facture.entity';
import { DetailFacture } from './@commands/entities/detailFacture.entity';
import { Paiement } from './@commands/entities/paiement.entity';
import { UserModule } from './user/user.module';
import { ClientModule } from './client/client.module';
import { ProduitModule } from './produit/produit.module';
import { PaiementModule } from './paiement/paiement.module';
import { AuthModule } from './auth/auth.module';
import { FactureModule } from './facture/facture.module';
import { DetailFactureModule } from './detail-facture/detail-facture.module';

@Module({
  // imports: [TypeOrmModule.forRoot(config), GestFactModule],
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      username: 'postgres',
      password: 'postgres',
      port: 5432,
      host: 'localhost',
      database: 'gest_db',
      synchronize: true,
      entities: [User, Client, Produit, Facture, DetailFacture, Paiement],
    }),
    UserModule,
    ClientModule,
    ProduitModule,
    PaiementModule,
    AuthModule,
    FactureModule,
    DetailFactureModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {
  constructor(private readonly appService: AppService) {}

  async onApplicationBootstrap() {
    // if(this.config.get('environment'))
    // await this.appService.intData();
    // await this.appService.initFonction();
    // await this.appService.initMotifAbscence(true);
    // await this.appService.initModule();
    // await this.appService.initDefaultUser();

    // await this.appService.initOption();
    await this.appService.initAdmin();
    console.log('Application is start successfully !!!');
  }
}
