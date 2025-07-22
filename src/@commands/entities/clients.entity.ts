import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
import { Facture } from './facture.entity';

@Entity()
export class Client {
  @PrimaryGeneratedColumn()
  id: number;
  @Column()
  nom: string;
  @Column({ nullable: true })
  email?: string;

  @Column({ nullable: true })
  adresse?: string;

  @Column({ nullable: true })
  tel?: string;
  @Column()
  dateIns: Date;
  @OneToMany(() => Facture, (facture) => facture.client, {
    cascade: true,
    onDelete: 'CASCADE',
  })
  factures: Facture[];
}
