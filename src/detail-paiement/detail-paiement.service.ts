import { Injectable } from '@nestjs/common';
import { CreateDetailPaiementDto } from './dto/create-detail-paiement.dto';
import { UpdateDetailPaiementDto } from './dto/update-detail-paiement.dto';

@Injectable()
export class DetailPaiementService {
  create(createDetailPaiementDto: CreateDetailPaiementDto) {
    return 'This action adds a new detailPaiement';
  }

  findAll() {
    return `This action returns all detailPaiement`;
  }

  findOne(id: number) {
    return `This action returns a #${id} detailPaiement`;
  }

  update(id: number, updateDetailPaiementDto: UpdateDetailPaiementDto) {
    return `This action updates a #${id} detailPaiement`;
  }

  remove(id: number) {
    return `This action removes a #${id} detailPaiement`;
  }
}
