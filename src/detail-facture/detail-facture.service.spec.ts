import { Test, TestingModule } from '@nestjs/testing';
import { DetailFactureService } from './detail-facture.service';

describe('DetailFactureService', () => {
  let service: DetailFactureService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [DetailFactureService],
    }).compile();

    service = module.get<DetailFactureService>(DetailFactureService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
