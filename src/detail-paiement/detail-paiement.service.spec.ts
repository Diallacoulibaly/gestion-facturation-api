import { Test, TestingModule } from '@nestjs/testing';
import { DetailPaiementService } from './detail-paiement.service';

describe('DetailPaiementService', () => {
  let service: DetailPaiementService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [DetailPaiementService],
    }).compile();

    service = module.get<DetailPaiementService>(DetailPaiementService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
