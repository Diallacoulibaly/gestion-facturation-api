import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { DetailPaiementService } from './detail-paiement.service';
import { CreateDetailPaiementDto } from './dto/create-detail-paiement.dto';
import { UpdateDetailPaiementDto } from './dto/update-detail-paiement.dto';

@Controller('detail-paiement')
export class DetailPaiementController {
  constructor(private readonly detailPaiementService: DetailPaiementService) {}

  @Post()
  create(@Body() createDetailPaiementDto: CreateDetailPaiementDto) {
    return this.detailPaiementService.create(createDetailPaiementDto);
  }

  @Get()
  findAll() {
    return this.detailPaiementService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.detailPaiementService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateDetailPaiementDto: UpdateDetailPaiementDto) {
    return this.detailPaiementService.update(+id, updateDetailPaiementDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.detailPaiementService.remove(+id);
  }
}
