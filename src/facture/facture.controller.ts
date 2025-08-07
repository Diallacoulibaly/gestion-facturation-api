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
import { FactureService } from './facture.service';
import { CreateFactureDto } from './dto/create-facture.dto';
import { UpdateFactureDto } from './dto/update-facture.dto';
import { Facture } from 'src/@commands/entities/facture.entity';
import { TestFactureDto } from './dto/test-dto';
import { Response } from 'express';
import { FiltreWrapper } from './rapport/filtre-wrapper';
@Controller('facture')
export class FactureController {
  constructor(private readonly factureService: FactureService) {}

  @Post('save')
  create(@Body() createFactureDto: CreateFactureDto): Promise<Facture> {
    console.log('Reçu :', createFactureDto);
    return this.factureService.create(createFactureDto);
  }

  @Get('all')
  findAll(): Promise<Facture[]> {
    return this.factureService.findAll();
  }
  @Get('client/:clientId')
  async getFacturesByClient(@Param('clientId') clientId: number) {
    return this.factureService.findByClientId(clientId);
  }

  @Get(':id')
  findOne(@Param('id') id: string): Promise<Facture> {
    // console.log('ertyuiyuyii');
    return this.factureService.findOne(+id);
  }

  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() updateFactureDto: UpdateFactureDto,
  ): Promise<Facture> {
    console.log('DTO reçu pour mise à jour :', updateFactureDto);
    return this.factureService.update(+id, updateFactureDto);
  }
  @Patch(':id/statut')
  changerStatut(
    @Param('id') id: number,
    @Body('status') status: 'proforma' | 'facture' | 'payée' | 'annulée',
  ) {
    return this.factureService.changerStatut(id, status);
  }
  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.factureService.remove(+id);
  }
  @Post('export')
  async exportFacturesExcel(
    @Body() filtre: FiltreWrapper,
    @Res() res: Response,
  ) {
    const arrayBuffer = await this.factureService.exportFacturesExcel(filtre);

    const buffer = Buffer.from(arrayBuffer);

    res.setHeader(
      'Content-Type',
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    );
    res.setHeader(
      'Content-Disposition',
      `attachment; filename=rapport_factures.xlsx`,
    );

    res.send(buffer);
  }
  // @Get(':id/pdf')
  // async downloadFacturePdf(@Param('id') id: number, @Res() res: Response) {
  //   const pdfBuffer = await this.factureService.generateFacturePdf(+id);
  //   res.set({
  //     'Content-Type': 'application/pdf',
  //     'Content-Disposition': `attachment; filename=facture_${id}.pdf`,
  //   });
  //   res.send(pdfBuffer);
  // }
}
