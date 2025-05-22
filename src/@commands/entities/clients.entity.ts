import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
import { Facture } from './facture.entity';

@Entity()
export class Client {
  @PrimaryGeneratedColumn()
  id: number;
  @Column()
  nom: string;
  @Column('text')
  adresse: string;
  @Column()
  email: string;
  @Column()
  tel: string;
  @Column()
  dateIns: Date;
  @OneToMany(() => Facture, (facture) => facture.client)
  factures: Facture[];
}
