import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { DetailFactureService } from './detail-facture.service';
import { CreateDetailFactureDto } from './dto/create-detail-facture.dto';
import { UpdateDetailFactureDto } from './dto/update-detail-facture.dto';

@Controller('detail-facture')
export class DetailFactureController {
  constructor(private readonly detailFactureService: DetailFactureService) {}

  @Post()
  create(@Body() createDetailFactureDto: CreateDetailFactureDto) {
    return this.detailFactureService.create(createDetailFactureDto);
  }

  @Get()
  findAll() {
    return this.detailFactureService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.detailFactureService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateDetailFactureDto: UpdateDetailFactureDto) {
    return this.detailFactureService.update(+id, updateDetailFactureDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.detailFactureService.remove(+id);
  }
}
