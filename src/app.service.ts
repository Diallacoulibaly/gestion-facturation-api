import { Injectable } from '@nestjs/common';
import { EntityManager } from 'typeorm';
import { User } from './@commands/entities/user.entity';
import * as bcrypt from 'bcrypt';

@Injectable()
export class AppService {
  constructor(private readonly em: EntityManager) {}
  getHello(): string {
    return 'Hello World!';
  }
  getCustom(): string {
    return 'Hrllo custom world';
  }
  postMessage(name: string): string {
    return `message posté ${name}`;
  }
  async initAdmin(): Promise<string> {
    console.log('Initialisation admin...');
    // On cherche si l'admin existe déjà
    const userAdmin = await this.em.findBy(User, { login: 'admin' });
    if (userAdmin.length == 0) {
      // On n'a pas de user admin, on le crée
      const user = new User();
      user.login = 'admin';
      user.email = 'dialla@gmail.com';
      user.password = 'coul123';
      user.role = 'admin';
      user.isActive = true;
      user.salt = await bcrypt.genSalt();
      user.password = await bcrypt.hash(user.password, user.salt);
      await this.em.save(user);
      return 'Admin créé avec succès';
    }

    return 'Initialisation admin';
  }
}
