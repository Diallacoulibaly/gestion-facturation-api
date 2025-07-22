import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
import { DetailFacture } from './detailFacture.entity';

@Entity()
export class Produit {
  @PrimaryGeneratedColumn()
  id: number;
  @Column()
  nomProd: string;

  @Column('text')
  desc: string;
  @Column('decimal', { precision: 10, scale: 2 })
  price_unitaire: number;
  @Column('decimal', { precision: 5, scale: 2 })
  tva: number;
  @OneToMany(
    (type) => DetailFacture,
    (detailfacture) => detailfacture.produit,
    {
      cascade: true,
      onDelete: 'CASCADE',
    },
  )
  detailsfacture: DetailFacture[];
}
