import { Module } from '@nestjs/common';
import { DetailPaiementService } from './detail-paiement.service';
import { DetailPaiementController } from './detail-paiement.controller';

@Module({
  controllers: [DetailPaiementController],
  providers: [DetailPaiementService],
})
export class DetailPaiementModule {}
