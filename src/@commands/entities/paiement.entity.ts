import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  OneToMany,
  ManyToOne,
} from 'typeorm';
import { Facture } from './facture.entity';
@Entity()
export class Paiement {
  @PrimaryGeneratedColumn()
  id: number;
  @Column()
  factureId: number;
  @ManyToOne(() => Facture, (facture) => facture.paiements, {
    onDelete: 'CASCADE',
  })
  facture: Facture;

  @Column({
    type: 'enum',
    enum: ['espèces', 'carte', 'virement', 'chèque'],
    default: 'espèces',
  })
  modePaiement: 'espèces' | 'carte' | 'virement' | 'chèque';

  // @Column({
  //   type: 'enum',
  //   enum: ['en attente', 'confirmé', 'annulé'],
  //   default: 'en attente',
  // })
  // status: 'en attente' | 'confirmé' | 'annulé';
  @Column('decimal', { precision: 10, scale: 2, default: 0 })
  montantPaye: number;
  @Column()
  datePaiement: Date;

  // @Column('decimal', { precision: 10, scale: 2, default: 0 })
  // montantRestant: number;
}
