import { Injectable } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { User } from 'src/@commands/entities/user.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';
import { promises } from 'dns';
import { error } from 'console';

@Injectable()
export class UserService {
  constructor(
    @InjectRepository(User)
    private userRepository: Repository<User>,
  ) {}
  async create(createUserDto: CreateUserDto): Promise<User> {
    //generer une chaine de caractère unique qui sera associer au mot de passe
    const salt = await bcrypt.genSalt();
    //permet de hasher le mot de passe
    const hashedPassword = await bcrypt.hash(createUserDto.password, salt);
    //permet de créer un user avec les infos(email etc) puis le mot de passe hashé
    const user = this.userRepository.create({
      ...createUserDto,
      password: hashedPassword,
      salt: salt,
    });

    //sauvegarder le user dans la base de données
    return this.userRepository.save(user);
  }
  findAll() {
    return this.userRepository.find();
  }
  //je doit mettre le async et le promise<user>
  async findOne(email: string): Promise<User> {
    const user = await this.userRepository.findOneBy({ email });
    if (!user) {
      throw new Error('User introuvable');
    }
    return user;
  }

  update(id: number, updateUserDto: UpdateUserDto) {
    return `This action updates a #${id} user`;
  }

  remove(id: number) {
    return `This action removes a #${id} user`;
  }
}
