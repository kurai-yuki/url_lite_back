import {
  ConflictException,
  Injectable,
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import { LinkCategoryRepository } from './link-category.repository';
import { plainToInstance } from 'class-transformer';
import { LinkCategoryResponseDto } from '@/dtos/response/link-category.response.dto';
import { CreateLinkCategoryRequestDto } from '@/dtos/request/create-link-category.request.dto';
import { UserService } from '@/user/user.service';

@Injectable()
export class LinkCategoryService {
  constructor(
    private userService: UserService,
    private linkCategoryRepository: LinkCategoryRepository,
  ) {}

  async getCategories(): Promise<LinkCategoryResponseDto[]> {
    const categories = await this.linkCategoryRepository.get();

    return plainToInstance(LinkCategoryResponseDto, categories);
  }

  async getCategoriesByUserId(
    userId: number,
  ): Promise<LinkCategoryResponseDto[]> {
    const category =
      await this.linkCategoryRepository.getCategoryByUserId(userId);

    return plainToInstance(LinkCategoryResponseDto, category);
  }

  async getCategoryById(id: number): Promise<LinkCategoryResponseDto> {
    const category = await this.linkCategoryRepository.getById(id);

    if (!category) {
      throw new NotFoundException('Categoria não encontrada!', {
        description: 'Category with this id not found!',
      });
    }

    return plainToInstance(LinkCategoryResponseDto, category);
  }

  async createCategory(payload: CreateLinkCategoryRequestDto): Promise<void> {
    const category =
      await this.linkCategoryRepository.getCategoryByName(payload);

    if (category) {
      throw new ConflictException('Categoria com esse nome já existe!', {
        description: 'Category with this name alredy exists!',
      });
    }

    await this.userService.getUserByUserId(payload.userId);

    try {
      await this.linkCategoryRepository.create({
        name: payload.name,
        createdBy: payload.userId,
      });
    } catch (error) {
      throw new InternalServerErrorException(
        'Erro ao tentar salvar categoria!',
        {
          cause: error,
        },
      );
    }
  }

  async deleteCategory(categoryId: number): Promise<void> {
    await this.linkCategoryRepository.delete(categoryId);
  }
}
