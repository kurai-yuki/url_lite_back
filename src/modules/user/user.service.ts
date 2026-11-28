import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { UserRepository } from '@/user/user.repository';
import { UserResponseDto } from '@/dtos/response/user.response.dto';
import { plainToInstance } from 'class-transformer';

@Injectable()
export class UserService {
  constructor(private userRepository: UserRepository) {}

  async getUserByUserId(id: number): Promise<UserResponseDto> {
    const user = await this.userRepository.getById(id);

    if (!user) {
      throw new NotFoundException('Usuário não encontrando!', {
        description: 'User with this id was not found.',
      });
    }

    return plainToInstance(UserResponseDto, user);
  }

  async getUserByUsername(username: string): Promise<UserResponseDto> {
    const user = await this.userRepository.getUserByUsername(username);

    if (!user) {
      throw new NotFoundException('Usuário não encontrando!', {
        description: 'User with this username was not found.',
      });
    }

    return plainToInstance(UserResponseDto, user);
  }

  async createUser(username: string): Promise<UserResponseDto> {
    const alredyExists = await this.userRepository.getUserByUsername(username);
    if (alredyExists) {
      throw new ConflictException('Usuário com esse nome já existe!', {
        description: 'User with this username alredy exists!',
      });
    }

    const user = await this.userRepository.create({
      username,
    });

    return plainToInstance(UserResponseDto, user);
  }
}
