import { Injectable } from '@nestjs/common';
import { CreateClientDto } from './dto/create-client.dto';
import { UpdateClientDto } from './dto/update-client.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Client } from 'src/@commands/entities/clients.entity';
import { Repository } from 'typeorm';
// import { promises } from 'dns';
import { NotFoundException } from '@nestjs/common';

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
    return this.clientRepository.find();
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
    console.log('############################"');
    console.log(id);
    console.log(updateClientDto);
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
}
