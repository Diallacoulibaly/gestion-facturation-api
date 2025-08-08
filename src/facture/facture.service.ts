import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Facture } from 'src/@commands/entities/facture.entity';
import { Client } from 'src/@commands/entities/clients.entity';
import { Produit } from 'src/@commands/entities/produits.entity';
import { DetailFacture } from 'src/@commands/entities/detailFacture.entity';
import { CreateFactureDto } from './dto/create-facture.dto';
import { UpdateFactureDto } from './dto/update-facture.dto';
import { BadRequestException } from '@nestjs/common';
import { ListeFacturesExcel } from './rapport/rapport-facture.excel';
import { FiltreWrapper } from './rapport/filtre-wrapper';

@Injectable()
export class FactureService {
  constructor(
    @InjectRepository(Facture) private factureRepo: Repository<Facture>,
    @InjectRepository(Client) private clientRepo: Repository<Client>,
    @InjectRepository(DetailFacture)
    private detailFactureRepo: Repository<DetailFacture>,
    @InjectRepository(Produit) private produitRepo: Repository<Produit>,
  ) {}
  async generateNumero(): Promise<string> {
    // Récupère la facture avec le numéro le plus élevé
    const lastFacture = await this.factureRepo
      .createQueryBuilder('facture')
      .where("facture.numfacture LIKE 'FAC-%'")
      .orderBy('facture.numfacture', 'DESC')
      .getOne();

    let next = 1;

    if (lastFacture?.numfacture) {
      // Extraire le numéro
      const lastNum = parseInt(lastFacture.numfacture.replace('FAC-', ''), 10);
      next = lastNum + 1;
    }

    // Génère le nouveau numéro
    const numero = `FAC-${next.toString().padStart(4, '0')}`;
    return numero;
  }

  async create(createFactureDto: CreateFactureDto): Promise<Facture> {
    const facture = new Facture();

    const client = await this.clientRepo.findOneBy({
      id: createFactureDto.clientId,
    });
    if (!client) throw new NotFoundException('Client introuvable');

    facture.client = client;
    facture.numfacture = await this.generateNumero();
    facture.status = createFactureDto.status ?? 'proforma';

    let totalHT = 0;
    let totalTVA = 0;
    const details: DetailFacture[] = [];

    for (const ligne of createFactureDto.details) {
      const produit = await this.produitRepo.findOneBy({ id: ligne.produitId });
      if (!produit) {
        throw new NotFoundException(
          `Produit ID ${ligne.produitId} introuvable`,
        );
      }

      const prix =
        ligne.price && ligne.price > 0 ? ligne.price : produit.price_unitaire;
      const qte = ligne.qte;
      const tva = ligne.tva ?? 0.18;
      const tauxTva = tva / 100;

      const montantHT = prix * qte;
      const montantTVA = montantHT * tauxTva;
      const montantTTC = montantHT + montantTVA;

      const detail = this.detailFactureRepo.create({
        produit,
        qte,
        price: prix,
        tva,
        montantHT,
        montantTVA,
        montantTTC,
      });

      details.push(detail);
      totalHT += montantHT;
      totalTVA += montantTVA;
    }

    const remiseGlobale = createFactureDto.remise ?? 0;
    const montantHTApresRemise = totalHT - remiseGlobale;
    const montantTVAApresRemise = totalTVA;
    const montantTTCApresRemise = montantHTApresRemise + montantTVAApresRemise;

    facture.details = details;
    facture.montantHT = parseFloat(montantHTApresRemise.toFixed(2));
    facture.montantTVA = parseFloat(montantTVAApresRemise.toFixed(2));
    facture.montantTTC = parseFloat(montantTTCApresRemise.toFixed(2));
    facture.remise = remiseGlobale;
    facture.montantPaye = 0;
    facture.montantRestant = parseFloat(montantTTCApresRemise.toFixed(2));

    return this.factureRepo.save(facture);
  }
  async findAll(): Promise<Facture[]> {
    return this.factureRepo.find({
      relations: ['client', 'details', 'details.produit'],
      order: { id: 'DESC' },
    });
  }
  async findByClientId(clientId: number): Promise<Facture[]> {
    const client = await this.clientRepo.findOne({ where: { id: clientId } });
    if (!client) {
      throw new NotFoundException(`Client ID ${clientId} introuvable`);
    }

    return this.factureRepo.find({
      where: { client: { id: clientId } },
      relations: ['client', 'details', 'details.produit'],
      order: { id: 'DESC' },
    });
  }
  async findOne(id: number): Promise<Facture> {
    const facture = await this.factureRepo.findOne({
      where: { id },
      relations: ['client', 'details', 'details.produit'],
    });
    if (!facture) throw new NotFoundException('Facture introuvable');
    return facture;
  }
  async changerStatut(
    id: number,
    status: 'proforma' | 'facture' | 'payée' | 'annulée',
  ): Promise<Facture> {
    const facture = await this.factureRepo.findOneBy({ id });
    if (!facture) throw new NotFoundException('Facture introuvable');

    facture.status = status;
    return this.factureRepo.save(facture);
  }

  async update(id: number, dto: UpdateFactureDto): Promise<Facture> {
    console.log('###DAns UPDATE ####');
    const facture = await this.factureRepo.findOne({
      where: { id },
      relations: ['details'],
    });

    if (!facture) {
      throw new NotFoundException('Facture introuvable');
    }

    if (facture.status === 'facture' || facture.status === 'annulée') {
      throw new BadRequestException(
        `La facture avec le statut "${facture.status}" ne peut pas être modifiée.`,
      );
    }

    // Supprimer les anciens détails
    await this.detailFactureRepo.delete({ facture: { id } });

    const nouveauxDetails: DetailFacture[] = [];

    for (const d of dto.details || []) {
      if (!d.produitId) {
        throw new BadRequestException('produitId manquant dans un détail');
      }

      const produit = await this.produitRepo.findOneBy({ id: d.produitId });
      if (!produit) {
        throw new NotFoundException(`Produit ${d.produitId} introuvable`);
      }

      try {
        const prix = Number(d.price ?? produit.price_unitaire);
        const qte = Number(d.qte ?? 1);
        const tva = Number(d.tva ?? 0);

        const montantHT = parseFloat((prix * qte).toFixed(2));
        const montantTVA = parseFloat(((montantHT * tva) / 100).toFixed(2));
        const montantTTC = parseFloat((montantHT + montantTVA).toFixed(2));

        const detail = this.detailFactureRepo.create({
          id,
          produit,
          qte,
          price: prix,
          tva,
          montantHT,
          montantTVA,
          montantTTC,
          facture, // Liaison avec la facture
        });

        nouveauxDetails.push(detail);
      } catch (error) {
        console.log('error.....', error);
      }
    }

    // Enregistrer les nouveaux détails
    await this.detailFactureRepo.save(nouveauxDetails);

    // Recalcul des totaux avec sécurité
    const totalHT = Number(
      nouveauxDetails
        .reduce((sum, d) => sum + Number(d.montantHT ?? 0), 0)
        .toFixed(2),
    );

    const totalTVA = Number(
      nouveauxDetails
        .reduce((sum, d) => sum + Number(d.montantTVA ?? 0), 0)
        .toFixed(2),
    );

    const totalTTC = Number((totalHT + totalTVA).toFixed(2));

    // Vérification du client
    if (dto.clientId) {
      const client = await this.clientRepo.findOneBy({ id: dto.clientId });
      if (!client) throw new NotFoundException('Client introuvable');
      facture.client = client;
    }

    // Mise à jour de la facture
    facture.status = dto.status ?? facture.status;
    console.log('status', facture.status);
    facture.remise = dto.remise ?? 0;
    facture.montantPaye = dto.montantPaye ?? 0;
    facture.details = nouveauxDetails;
    facture.montantHT = totalHT;
    facture.montantTVA = totalTVA;
    facture.montantTTC = totalTTC;
    facture.montantRestant = Number(
      (totalTTC - facture.montantPaye).toFixed(2),
    );

    return this.factureRepo.save(facture);
  }

  // async update(id: number, dto: UpdateFactureDto) {
  // const facture = await this.factureRepo.findOne({
  //   where: { id },
  //   relations: ['details', 'details.produit'],
  // });
  // if (!facture) throw new NotFoundException('Facture introuvable');
  // if (dto.status) {
  //   facture.status = dto.status as 'proforma' | 'facture' |'payée'| 'annulée';
  // }
  // if (dto.montantPaye !== undefined) {
  //   facture.montantPaye = Number(dto.montantPaye);
  // }
  // if (dto.details?.length) {
  //   for (const detailDto of dto.details) {
  //     const ligne = facture.details.find((l) => l.id === detailDto.id);
  //     if (!ligne) continue;
  //     const prix =
  //       detailDto.price !== undefined
  //         ? Number(detailDto.price)
  //         : ligne.produit.price_unitaire;
  //     const qte =
  //       detailDto.qte !== undefined ? Number(detailDto.qte) : ligne.qte;
  //     // const remise =
  //     //   detailDto.tauxRemise !== undefined
  //     //     ? Number(detailDto.tauxRemise)
  //     //     : ligne.tauxRemise;
  //     const tva =
  //       detailDto.tva !== undefined ? Number(detailDto.tva) : ligne.tva;
  //     const montantHTAvantRemise = prix * qte;
  //     const montantRemise = montantRremise;
  //     const montantHT = montantHTAvantRemise - montantRemise;
  // const montantTVA = montantHT * (tva / 100);
  //     const montantTTC = montantHT + montantTVA;
  //     ligne.price = prix;
  //     ligne.qte = qte;
  //     // ligne.tauxRemise = remise;
  //     ligne.tva = tva;
  //     // ligne.montantRemise = montantRemise;
  //     ligne.montantHT = montantHT;
  //     ligne.montantTVA = montantTVA;
  //     ligne.montantTTC = montantTTC;
  //   }
  //   facture.montantHT = facture.details.reduce(
  //     (sum, d) => sum + Number(d.montantHT),
  //     0,
  //   );
  //   facture.montantTVA = facture.details.reduce(
  //     (sum, d) => sum + Number(d.montantTVA),
  //     0,
  //   );
  //   facture.montantRemise = facture.details.reduce(
  //     (sum, d) => sum + Number(d.montantRemise),
  //     0,
  //   );
  //   facture.montantTTC = facture.montantHT + facture.montantTVA;
  // }
  // facture.montantRestant = facture.montantTTC - facture.montantPaye;
  // await this.factureRepo.save(facture);
  // return this.factureRepo.findOne({
  //   where: { id: facture.id },
  //   relations: ['client', 'details', 'details.produit'],
  // });
  // }

  async remove(id: number): Promise<{ message: string }> {
    const facture = await this.findOne(id);
    if (facture.status === 'facture') {
      throw new BadRequestException(
        'Impossible de supprimer une facture validée.',
      );
    }

    await this.factureRepo.remove(facture);
    return { message: 'Facture supprimée avec succès' };
  }
  async exportFacturesExcel(filtre: FiltreWrapper): Promise<ArrayBuffer> {
    const query = this.factureRepo
      .createQueryBuilder('facture')
      .leftJoinAndSelect('facture.client', 'client');

    // //  Filtrage par mois
    // if (filtre.mois) {
    //   query.andWhere('EXTRACT(MONTH FROM facture.dateCreation) = :mois', {
    //     mois: filtre.mois,
    //   });
    // }

    // //  Filtrage par année
    // if (filtre.annee) {
    //   query.andWhere('EXTRACT(YEAR FROM facture.dateCreation) = :annee', {
    //     annee: filtre.annee,
    //   });
    // }

    //  Filtrage par client
    // Filtrage par client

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

    // Filtrage par status
    if (filtre.status && filtre.status !== 'tout') {
      query.andWhere('facture.status = :status', { status: filtre.status });
    }

    // Filtrage par date
    if (filtre.dateDebut && filtre.dateFin) {
      query.andWhere('facture.dateCreation BETWEEN :start AND :end', {
        start: filtre.dateDebut,
        end: filtre.dateFin,
      });
    } else if (filtre.dateDebut) {
      query.andWhere('facture.dateCreation >= :start', {
        start: filtre.dateDebut,
      });
    } else if (filtre.dateFin) {
      query.andWhere('facture.dateCreation <= :end', {
        end: filtre.dateFin,
      });
    }

    const factures = await query.getMany();

    if (factures.length > 0) {
      const workbook = ListeFacturesExcel(factures, filtre);
      return await workbook.xlsx.writeBuffer();
    } else {
      console.log('Aucune facture trouvée pour ce filtre');
      return new ArrayBuffer(0);
    }
  }

  //   async generatePdf(factureId: number): Promise<Buffer> {
  //   const facture = await this.factureRepo.findOne({
  //     where: { id: factureId },
  //     relations: ['client', 'details', 'details.produit'],
  //   });

  //   if (!facture) throw new NotFoundException('Facture introuvable');

  //   const html = this.buildHtml(facture);
  //   const browser = await puppeteer.launch();
  //   const page = await browser.newPage();

  //   await page.setContent(html, { waitUntil: 'networkidle0' });
  //   const pdf = await page.pdf({ format: 'A4', printBackground: true });

  //   await browser.close();
  //   return pdf;
  // }
}
