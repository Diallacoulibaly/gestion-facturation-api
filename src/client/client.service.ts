import { Injectable } from '@nestjs/common';
import { CreateClientDto } from './dto/create-client.dto';
import { UpdateClientDto } from './dto/update-client.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Client } from 'src/@commands/entities/clients.entity';
import { Repository } from 'typeorm';
// import { promises } from 'dns';
import { NotFoundException } from '@nestjs/common';
import { Workbook } from 'exceljs';
import { ListeClientExcel } from './rapport/client-rapport.excel';

@Injectable()
export class ClientService {
  constructor(
    @InjectRepository(Client) private clientRepository: Repository<Client>,
  ) {}
  async create(createClientDto: CreateClientDto): Promise<Client> {
    const client = this.clientRepository.create(createClientDto);
    console.log(client);
    return this.clientRepository.save(client);
  }

  async findAll(): Promise<Client[]> {
    return this.clientRepository.find({ order: { id: 'DESC' } });
  }

  async findOne(id: number): Promise<Client> {
    const client = await this.clientRepository.findOneBy({ id });
    if (!client) {
      throw new Error('Client introuvable');
    }
    return client;
  }

  async update(
    id: number,
    updateClientDto: UpdateClientDto,
  ): Promise<Client | null> {
    const client = await this.clientRepository.findOneBy({ id });
    if (!client) {
      throw new NotFoundException(`Client with id ${id} not found`);
    }

    await this.clientRepository.update(id, {
      ...updateClientDto,
      dateIns: client.dateIns,
    });

    const newClient = await this.clientRepository.findOne({ where: { id } });
    return newClient;
  }
  async remove(id: number) {
    const client = await this.clientRepository.findOneBy({ id });
    if (!client) {
      throw new NotFoundException(`Client with id ${id} not found`);
    }

    await this.clientRepository.delete(id);
    return { message: `Client #${id} supprimé avec succès.` };
  }
  // async export() {
  //   const workbook = new Workbook();
  //   const req = 'a.id>0';
  //   const list: Client[] = await this.clientRepository
  //     .createQueryBuilder('a')
  //     .where(req)
  //     .getMany();
  //   console.log(list);

  //   const worksheet = workbook.addWorksheet('Liste des clients');
  //   worksheet.columns = [
  //     {
  //       header: '',
  //       key: 'dateIns',
  //       width: 15,
  //     },
  //     {
  //       header: '',
  //       key: 'nom',
  //       width: 45,
  //     },
  //     {
  //       header: '',
  //       key: 'adresse',
  //       width: 15,
  //     },
  //     {
  //       header: '',
  //       key: 'email',
  //       width: 20,
  //     },
  //     {
  //       header: '',
  //       key: 'tel',
  //       width: 45,
  //     },
  //   ];
  //   worksheet.mergeCells('A1:E1');
  //   const headerRow = worksheet.getRow(1);
  //   const headerCell = headerRow.getCell(1);
  //   headerCell.value = 'Liste des clients';
  //   headerCell.font = { name: 'Arial Narrow', size: 14, bold: true };
  //   headerCell.alignment = { horizontal: 'center' };
  //   headerCell.fill = {
  //     type: 'pattern',
  //     pattern: 'solid',
  //     fgColor: { argb: 'FFC5D9F1' },
  //   };
  //   const titleRows = worksheet.addRow([
  //     'Date d\inscription',
  //     'Nom',
  //     'Adresse',
  //     'email',
  //     'Telephone',
  //   ]);
  //   titleRows.eachCell((cell) => {
  //     cell.fill = {
  //       type: 'pattern',
  //       pattern: 'solid',
  //       fgColor: { argb: 'FF4BACC6' },
  //     };
  //   });
  //   worksheet.headerFooter.oddFooter = 'Page &P sur &N';
  //   list.forEach((items) => {
  //     const row = worksheet.addRow([
  //       items.dateIns ?? '',
  //       items.nom ?? '',
  //       items.adresse ?? '',
  //       items.email ?? '',

  //       items.tel ?? '',
  //     ]);
  //     row.eachCell((cell) => {
  //       cell.border = {
  //         top: { style: 'thin' },
  //         left: { style: 'thin' },
  //         bottom: { style: 'thin' },
  //         right: { style: 'thin' },
  //       };
  //     });
  //   });
  // }

  async export() {
    let buffer;
    const list = await this.clientRepository.find();
    if (list.length > 0) {
      buffer = await ListeClientExcel(list).xlsx.writeBuffer();
    } else {
      console.log('La liste est vide !!');
    }
    return buffer;
  }
}
