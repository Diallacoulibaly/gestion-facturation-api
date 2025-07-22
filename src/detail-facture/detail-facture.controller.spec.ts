import { Test, TestingModule } from '@nestjs/testing';
import { DetailFactureController } from './detail-facture.controller';
import { DetailFactureService } from './detail-facture.service';

describe('DetailFactureController', () => {
  let controller: DetailFactureController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [DetailFactureController],
      providers: [DetailFactureService],
    }).compile();

    controller = module.get<DetailFactureController>(DetailFactureController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
