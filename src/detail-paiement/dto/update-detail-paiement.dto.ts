import { PartialType } from '@nestjs/mapped-types';
import { CreateDetailPaiementDto } from './create-detail-paiement.dto';

export class UpdateDetailPaiementDto extends PartialType(CreateDetailPaiementDto) {}
