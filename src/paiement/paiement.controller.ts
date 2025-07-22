import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
} from '@nestjs/common';
import { PaiementService } from './paiement.service';
import { CreatePaiementDto } from './dto/create-paiement.dto';
import { UpdatePaiementDto } from './dto/update-paiement.dto';
import { Paiement } from 'src/@commands/entities/paiement.entity';

@Controller('paiement')
export class PaiementController {
  constructor(private readonly paiementService: PaiementService) {}

  @Post()
  create(@Body() createPaiementDto: CreatePaiementDto): Promise<Paiement> {
    return this.paiementService.create(createPaiementDto);
  }

  @Get()
  findAll(): Promise<Paiement[]> {
    return this.paiementService.findAll();
  }
  @Get('facture/:factureId')
  async getPaiementsByFacture(@Param('factureId') factureId: number) {
    return this.paiementService.findByFactureId(factureId);
  }

  @Get(':id')
  findOne(@Param('id') id: string): Promise<Paiement> {
    return this.paiementService.findOne(+id);
  }

  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() updatePaiementDto: UpdatePaiementDto,
  ): Promise<Paiement | null> {
    return this.paiementService.update(+id, updatePaiementDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.paiementService.remove(+id);
  }
}
