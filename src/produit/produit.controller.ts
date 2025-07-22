import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
} from '@nestjs/common';
import { ProduitService } from './produit.service';
import { CreateProduitDto } from './dto/create-produit.dto';
import { UpdateProduitDto } from './dto/update-produit.dto';
import { Produit } from 'src/@commands/entities/produits.entity';
@Controller('produit')
export class ProduitController {
  constructor(private readonly produitService: ProduitService) {}

  @Post('enregistrer')
  create(@Body() createProduitDto: CreateProduitDto): Promise<Produit> {
    return this.produitService.create(createProduitDto);
  }

  @Get('all')
  findAll(): Promise<Produit[]> {
    return this.produitService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string): Promise<Produit> {
    console.log('Produit id:', id);
    return this.produitService.findOne(+id);
  }

  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() updateProduitDto: UpdateProduitDto,
  ): Promise<Produit | null> {
    return this.produitService.update(+id, updateProduitDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.produitService.remove(+id);
  }
}
