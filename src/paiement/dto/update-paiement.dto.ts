import { PartialType } from '@nestjs/mapped-types';
import { CreatePaiementDto } from './create-paiement.dto';

export class UpdatePaiementDto {
  factureId?: number;
  modePaiement?: 'espèces' | 'carte' | 'virement' | 'chèque';
  // status?: 'en attente' | 'confirmé' | 'annulé';
  montantPaye?: number;
  datePaiement?: Date;
}
