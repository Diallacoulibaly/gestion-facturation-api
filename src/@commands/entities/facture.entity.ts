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
  @Column()
  numfacture: string;

  @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  dateCreation: Date;

  @Column({
    type: 'enum',
    enum: ['brouillon', 'envoyée', 'payée', 'annulée'],
    default: 'brouillon',
  })
  status: 'brouillon' | 'envoyée' | 'payée' | 'annulée';

  @Column('decimal', { precision: 10, scale: 2, default: 0 })
  montantHT: number;

  @Column('decimal', { precision: 10, scale: 2, default: 0 })
  montantTVA: number;

  @Column('decimal', { precision: 10, scale: 2, default: 0 })
  montantTTC: number;
  @Column('decimal', { precision: 10, scale: 2, default: 0 })
  montantPaye: number;
  @Column('decimal', { precision: 10, scale: 2, default: 0 })
  montantRestant: number;
  //Suppression de lui et de ses dependants
  @ManyToOne(() => Client, (client) => client.factures)
  client: Client;

  @OneToMany(() => DetailFacture, (detail) => detail.facture)
  details: DetailFacture[];
  //pour enregistrer automatiquement dans la base

  @OneToMany(() => Paiement, (paiement) => paiement.facture)
  paiements: Paiement[];
}
