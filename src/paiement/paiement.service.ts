import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Paiement } from 'src/@commands/entities/paiement.entity';
import { Facture } from 'src/@commands/entities/facture.entity';
import { CreatePaiementDto } from './dto/create-paiement.dto';
import { UpdatePaiementDto } from './dto/update-paiement.dto';
import { FiltreWrapper } from 'src/facture/rapport/filtre-wrapper';
import { ListePaiementsExcel } from './rapports/rapport-paiements.excel';
import { Client } from 'src/@commands/entities/clients.entity';

@Injectable()
export class PaiementService {
  constructor(
    @InjectRepository(Paiement)
    private paiementRepository: Repository<Paiement>,
    @InjectRepository(Facture)
    private factureRepository: Repository<Facture>,
    @InjectRepository(Client)
    private clientRepo: Repository<Client>,
  ) {}

  async create(dto: CreatePaiementDto): Promise<Paiement> {
    const facture = await this.factureRepository.findOneBy({
      id: dto.factureId,
    });

    if (!facture) {
      throw new NotFoundException('Facture introuvable');
    }

    if (facture.status === 'annulée') {
      throw new BadRequestException(
        "Impossible d'ajouter un paiement à une facture annulée.",
      );
    }

    if (facture.status === 'proforma') {
      throw new BadRequestException(
        "Impossible d'ajouter un paiement à une facture de type proforma.",
      );
    }

    if (dto.montantPaye <= 0) {
      throw new BadRequestException(
        'Le montant payé doit être supérieur à zéro.',
      );
    }

    if (dto.montantPaye > facture.montantRestant) {
      throw new BadRequestException(
        `Le montant payé (${dto.montantPaye}) dépasse le montant restant à payer (${facture.montantRestant}).`,
      );
    }

    const paiement = this.paiementRepository.create({
      ...dto,
      facture,
    });

    const saved = await this.paiementRepository.save(paiement);

    await this.updateFactureAfterPaiement(facture.id);

    return this.paiementRepository.findOne({
      where: { id: saved.id },
      relations: ['facture'],
    });
  }

  async findAll(): Promise<Paiement[]> {
    return this.paiementRepository.find({
      relations: ['facture'],
      order: { id: 'DESC' },
    });
  }

  async findOne(id: number): Promise<Paiement> {
    const paiement = await this.paiementRepository.findOne({
      where: { id },
      relations: ['facture'],
      order: { id: 'DESC' },
    });
    if (!paiement) {
      throw new NotFoundException('Paiement introuvable');
    }
    return paiement;
  }

  async update(id: number, dto: UpdatePaiementDto): Promise<Paiement> {
    const paiement = await this.paiementRepository.findOneByOrFail({ id });

    if (dto.factureId) {
      const facture = await this.factureRepository.findOneByOrFail({
        id: dto.factureId,
      });
      paiement.facture = facture;
    }

    paiement.modePaiement = dto.modePaiement;
    // paiement.status = dto.status;
    paiement.montantPaye = dto.montantPaye;
    paiement.datePaiement = dto.datePaiement;

    await this.paiementRepository.save(paiement);

    await this.updateFactureAfterPaiement(paiement.facture.id);
    return paiement;
  }

  async remove(id: number): Promise<void> {
    const paiement = await this.paiementRepository.findOne({
      where: { id },
      relations: ['facture'],
      order: { id: 'DESC' },
    });

    if (paiement) {
      await this.paiementRepository.remove(paiement);
      await this.updateFactureAfterPaiement(paiement.facture.id);
    }
  }

  private async updateFactureAfterPaiement(factureId: number) {
    const facture = await this.factureRepository.findOneBy({ id: factureId });
    if (!facture || facture.status === 'annulée') return;

    const paiements = await this.paiementRepository.find({
      where: { facture: { id: factureId } },
    });

    const total = paiements.reduce((sum, p) => sum + Number(p.montantPaye), 0);

    facture.montantPaye = total;
    facture.montantRestant = Number(facture.montantTTC) - total;

    facture.status =
      total >= Number(facture.montantTTC)
        ? 'payée'
        : total > 0
          ? 'facture'
          : 'proforma';

    await this.factureRepository.save(facture);
  }
  async findByFactureId(factureId: number): Promise<Paiement[]> {
    return this.paiementRepository.find({
      where: { facture: { id: factureId } },
      order: { datePaiement: 'DESC' },
    });
  }
  async exportPaiementsExcel(filtre: FiltreWrapper): Promise<ArrayBuffer> {
    const query = this.paiementRepository
      .createQueryBuilder('paiement')
      .leftJoinAndSelect('paiement.facture', 'facture')
      .leftJoinAndSelect('facture.client', 'client');

    //  Filtrage par client
    if (filtre.client && filtre.client !== 'tout') {
      const clientId = Number(filtre.client);

      query.andWhere('client.id = :clientId', { clientId });

      const client = await this.clientRepo.findOne({
        where: { id: clientId },
      });

      if (client) {
        filtre.clientNom = client.nom;
      } else {
        filtre.clientNom = `ID ${clientId}`;
      }
    } else {
      filtre.clientNom = 'tout';
    }
    if (filtre.dateDebut && filtre.dateFin) {
      query.andWhere('paiement.datePaiement BETWEEN :start AND :end', {
        start: filtre.dateDebut,
        end: filtre.dateFin,
      });
    } else if (filtre.dateDebut) {
      query.andWhere('paiement.datePaiement >= :start', {
        start: filtre.dateDebut,
      });
    } else if (filtre.dateFin) {
      query.andWhere('paiement.datePaiement <= :end', {
        end: filtre.dateFin,
      });
    }

    if (filtre.status) {
      query.andWhere('facture.status = :status', { status: filtre.status });
    }

    if (filtre.modePaiement && filtre.modePaiement !== 'tout') {
      query.andWhere('paiement.modePaiement = :modePaiement', {
        modePaiement: filtre.modePaiement,
      });
    }

    const paiements = await query.getMany();
    console.log('Nombre de paiements trouvés:', paiements.length);

    if (paiements.length > 0) {
      const workbook = ListePaiementsExcel(paiements, filtre);
      return await workbook.xlsx.writeBuffer();
    } else {
      console.log('Aucun paiement trouvé pour ce filtre');
      return new ArrayBuffer(0);
    }
  }
}
