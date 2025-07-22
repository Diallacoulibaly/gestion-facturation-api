import { Module } from '@nestjs/common';
import { DetailFactureService } from './detail-facture.service';
import { DetailFactureController } from './detail-facture.controller';

@Module({
  controllers: [DetailFactureController],
  providers: [DetailFactureService],
})
export class DetailFactureModule {}
