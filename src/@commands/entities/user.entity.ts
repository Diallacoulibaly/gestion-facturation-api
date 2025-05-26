import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  // CreateDateColumn,
  // UpdateDateColumn,
} from 'typeorm';

@Entity()
export class User {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ unique: true })
  email: string;

  @Column()
  password: string;

  @Column({ default: true }) // si le user est actif ou non
  isActive: boolean;

  // Pour le login
  @Column()
  login: string;

  @Column({
    type: 'enum',
    enum: ['admin', 'user', 'comptable'],
    default: 'user',
  })
  role: 'admin' | 'user' | 'comptable';
  //pour le cryptage du mot de pass la colonne sert à ça
  @Column()
  salt: string;
  @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  createdAt: Date;

  @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  updatedAt: Date;
}
