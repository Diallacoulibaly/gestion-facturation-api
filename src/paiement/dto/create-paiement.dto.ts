export class CreatePaiementDto {
  factureId: number;
  modePaiement: 'espèces' | 'carte' | 'virement' | 'chèque';
  // status: 'en attente' | 'confirmé' | 'annulé';
  montantPaye: number;
  datePaiement: Date;
}
