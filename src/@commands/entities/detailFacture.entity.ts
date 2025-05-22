import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from 'typeorm';
import { Facture } from './facture.entity';
import { Produit } from './produits.entity';

@Entity()
export class DetailFacture {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => Facture, (facture) => facture.details)
  facture: Facture;
  //eager:true charger automatiquement quand tu recupère l'entite principale
  @ManyToOne(() => Produit, (produit) => produit.detailsfacture)
  produit: Produit;

  @Column()
  qte: number;

  @Column('decimal', { precision: 5, scale: 2 })
  tva: number;
  @Column('decimal', { precision: 10, scale: 2, default: 0 })
  montantHT: number;

  @Column('decimal', { precision: 10, scale: 2, default: 0 })
  montantTVA: number;

  @Column('decimal', { precision: 10, scale: 2, default: 0 })
  montantTTC: number;
}
