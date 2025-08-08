export interface FiltreWrapper {
  client: number | string;
  status?: string;
  dateDebut?: Date;
  dateFin?: Date;
  semaine?: number;
  clientNom?: string;
  modePaiement?: string;
}
