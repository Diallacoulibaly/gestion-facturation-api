import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
} from '@nestjs/common';
import { FactureService } from './facture.service';
import { CreateFactureDto } from './dto/create-facture.dto';
import { UpdateFactureDto } from './dto/update-facture.dto';
import { Facture } from 'src/@commands/entities/facture.entity';
import { TestFactureDto } from './dto/test-dto';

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
}
