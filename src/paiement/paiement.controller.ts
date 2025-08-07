import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Res,
} from '@nestjs/common';
import { PaiementService } from './paiement.service';
import { CreatePaiementDto } from './dto/create-paiement.dto';
import { UpdatePaiementDto } from './dto/update-paiement.dto';
import { Paiement } from 'src/@commands/entities/paiement.entity';
import { FiltreWrapper } from 'src/facture/rapport/filtre-wrapper';
import { Response } from 'express';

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
  @Post('export')
  async exportPaiementsExcel(
    @Body() filtre: FiltreWrapper,
    @Res() res: Response,
  ) {
    const arrayBuffer = await this.paiementService.exportPaiementsExcel(filtre);

    const buffer = Buffer.from(arrayBuffer);

    res.setHeader(
      'Content-Type',
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    );
    res.setHeader(
      'Content-Disposition',
      `attachment; filename=rapport_paiements.xlsx`,
    );

    res.send(buffer);
  }
}
