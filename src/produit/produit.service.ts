import { Injectable } from '@nestjs/common';
import { CreateProduitDto } from './dto/create-produit.dto';
import { UpdateProduitDto } from './dto/update-produit.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Produit } from 'src/@commands/entities/produits.entity';
import { Repository } from 'typeorm';
import { error } from 'console';

@Injectable()
export class ProduitService {
  constructor(
    @InjectRepository(Produit) private productRepository: Repository<Produit>,
  ) {}
  async create(createProduitDto: CreateProduitDto): Promise<Produit> {
    const produit = this.productRepository.create(createProduitDto);
    return this.productRepository.save(produit);
  }

  async findAll(): Promise<Produit[]> {
    return this.productRepository.find({ order: { id: 'DESC' } });
  }

  async findOne(id: number): Promise<Produit> {
    const product = await this.productRepository.findOneBy({ id });
    if (!product) {
      throw new Error('Produit introuvable');
    }
    return product;
  }

  async update(
    id: number,
    updateProduitDto: UpdateProduitDto,
  ): Promise<Produit | null> {
    const produit = this.productRepository.findOneBy({ id });
    if (!produit) {
      throw error(`Produit with id ${id} not found`);
    }
    await this.productRepository.update(id, updateProduitDto);
    const newproduct = await this.productRepository.findOne({ where: { id } });
    return newproduct;
  }

  async remove(id: number) {
    const produit = await this.productRepository.findOneBy({ id });
    if (!produit) {
      throw error('Produit introuvable');
    }
    await this.productRepository.delete(id);
    return { message: `Produit #${id} supprimé avec succès.` };
  }
}
