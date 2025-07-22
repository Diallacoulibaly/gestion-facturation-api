import { Injectable } from '@nestjs/common';
import { CreateDetailFactureDto } from './dto/create-detail-facture.dto';
import { UpdateDetailFactureDto } from './dto/update-detail-facture.dto';

@Injectable()
export class DetailFactureService {
  create(createDetailFactureDto: CreateDetailFactureDto) {
    return 'This action adds a new detailFacture';
  }

  findAll() {
    return `This action returns all detailFacture`;
  }

  findOne(id: number) {
    return `This action returns a #${id} detailFacture`;
  }

  update(id: number, updateDetailFactureDto: UpdateDetailFactureDto) {
    return `This action updates a #${id} detailFacture`;
  }

  remove(id: number) {
    return `This action removes a #${id} detailFacture`;
  }
}
