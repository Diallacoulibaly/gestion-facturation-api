import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from 'typeorm';
import { Facture } from './facture.entity';
import { Produit } from './produits.entity';

@Entity()
export class DetailFacture {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => Facture, (facture) => facture.details, {
    onDelete: 'CASCADE',
  })
  facture: Facture;
  //eager:true charger automatiquement quand tu recupère l'entite principale
  @ManyToOne(() => Produit, (produit) => produit.detailsfacture, {
    onDelete: 'CASCADE',
  })
  produit: Produit;

  @Column()
  qte: number;

  @Column('decimal', { precision: 5, scale: 2, default: 0.18 })
  tva: number;
  @Column('decimal', { precision: 10, scale: 2, default: 0 })
  montantHT: number;

  @Column('decimal', { precision: 10, scale: 2, default: 0 })
  montantTVA: number;
  @Column({ type: 'float', nullable: true, default: 0 })
  price: number;
  // @Column({ type: 'float', nullable: true, default: 0 })
  // tauxRemise: number;
  // @Column({ type: 'float', nullable: true, default: 0 })
  // montantRemise: number;
  @Column('decimal', { precision: 15, scale: 2, default: 0 })
  montantTTC: number;
}
