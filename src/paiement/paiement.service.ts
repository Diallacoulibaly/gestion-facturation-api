import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Paiement } from './entities/paiement.entity';
import { CreatePaiementDto } from './dto/create-paiement.dto';
import { UpdatePaiementDto } from './dto/update-paiement.dto';

@Injectable()
export class PaiementService {
  constructor(
    @InjectRepository(Paiement)
    private paiementRepository: Repository<Paiement>,
  ) {}

  create(createPaiementDto: CreatePaiementDto) {
    const paiement = this.paiementRepository.create(createPaiementDto);
    return this.paiementRepository.save(paiement);
  }

  findAll() {
    return this.paiementRepository.find();
  }

  findOne(id: number) {
    return this.paiementRepository.findOneBy({ id });
  }

  update(id: number, updatePaiementDto: UpdatePaiementDto) {
    return this.paiementRepository.update(id, updatePaiementDto);
  }

  async remove(id: number) {
    await this.paiementRepository.delete(id);
    return { message: `Paiement #${id} supprimé avec succès.` };
  }
}
