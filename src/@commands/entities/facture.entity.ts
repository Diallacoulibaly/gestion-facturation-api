import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  OneToMany,
  ManyToOne,
  OneToOne,
} from 'typeorm';
import { Client } from './clients.entity';
import { DetailFacture } from './detailFacture.entity';
import { Paiement } from './paiement.entity';
@Entity()
export class Facture {
  @PrimaryGeneratedColumn()
  id: number;
  @Column({ unique: true })
  numfacture: string;

  @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  dateCreation: Date;
  @Column({ type: 'float', nullable: true, default: 0 })
  remise: number;

  @Column({
    type: 'enum',
    enum: ['proforma', 'facture', 'payée', 'annulée'],
    default: 'proforma',
  })
  status: 'proforma' | 'facture' | 'payée' | 'annulée';

  @Column('decimal', { precision: 15, scale: 2, default: 0 })
  montantHT: number;

  @Column('decimal', { precision: 15, scale: 2, default: 0 })
  montantTVA: number;

  @Column('decimal', { precision: 15, scale: 2, default: 0 })
  montantTTC: number;
  @Column('decimal', { precision: 15, scale: 2, default: 0 })
  montantPaye: number;
  @Column('decimal', { precision: 15, scale: 2, default: 0 })
  montantRestant: number;
  //Suppression de lui et de ses dependants
  @ManyToOne(() => Client, (client) => client.factures, { onDelete: 'CASCADE' })
  client: Client;

  @OneToMany(() => DetailFacture, (detail) => detail.facture, {
    cascade: true,
    eager: true,
  })
  details: DetailFacture[];
  //pour enregistrer automatiquement dans la base

  @OneToMany(() => Paiement, (paiement) => paiement.facture)
  paiements: Paiement[];
}
