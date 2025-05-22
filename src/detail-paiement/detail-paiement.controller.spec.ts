import { Test, TestingModule } from '@nestjs/testing';
import { DetailPaiementController } from './detail-paiement.controller';
import { DetailPaiementService } from './detail-paiement.service';

describe('DetailPaiementController', () => {
  let controller: DetailPaiementController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [DetailPaiementController],
      providers: [DetailPaiementService],
    }).compile();

    controller = module.get<DetailPaiementController>(DetailPaiementController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
