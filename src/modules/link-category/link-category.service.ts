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
import { UpdateLinkCategoryRequestDto } from '@/dtos/request/update-link-category.request.dto';

@Injectable()
export class LinkCategoryService {
  constructor(
    private userService: UserService,
    private linkCategoryRepository: LinkCategoryRepository,
  ) {}

  async getCategoriesByUserId(
    userId: number,
  ): Promise<LinkCategoryResponseDto[]> {
    const categories =
      await this.linkCategoryRepository.getCategoryByUserId(userId);

    const ids = categories.map((category) => category.id);

    const linksCount =
      await this.linkCategoryRepository.getMultipleLinksCount(ids);
    const linksCountMap = new Map<number, number>(
      linksCount.map((link) => [link.id, link.count]),
    );

    const response = categories.map((category) => {
      const count = linksCountMap.get(category.id);

      return {
        ...category,
        linkCount: count,
      };
    });

    return plainToInstance(LinkCategoryResponseDto, response);
  }

  async getCategoryById(id: number): Promise<LinkCategoryResponseDto> {
    const category = await this.linkCategoryRepository.getById(id);

    if (!category) {
      throw new NotFoundException('Categoria não encontrada!', {
        description: 'Category with this id not found!',
      });
    }

    const linkCount = await this.linkCategoryRepository.getLinkCount(id);

    return plainToInstance(LinkCategoryResponseDto, {
      ...category,
      linkCount,
    });
  }

  async createCategory(
    payload: CreateLinkCategoryRequestDto,
  ): Promise<LinkCategoryResponseDto> {
    const category =
      await this.linkCategoryRepository.getCategoryByName(payload);

    if (category) {
      throw new ConflictException('Categoria com esse nome já existe!', {
        description: 'Category with this name alredy exists!',
      });
    }

    await this.userService.getUserByUserId(payload.userId);

    try {
      const createdCategory = await this.linkCategoryRepository.create({
        name: payload.name,
        createdBy: payload.userId,
      });

      return plainToInstance(LinkCategoryResponseDto, createdCategory);
    } catch (error) {
      throw new InternalServerErrorException(
        'Erro ao tentar salvar categoria!',
        {
          cause: error,
        },
      );
    }
  }

  async updateLinkCategory(
    id: number,
    payload: UpdateLinkCategoryRequestDto,
  ): Promise<LinkCategoryResponseDto> {
    const category =
      await this.linkCategoryRepository.getCategoryByName(payload);

    if (category?.name == payload.name) {
      throw new ConflictException('Categoria com esse nome já existe!', {
        description: 'Category with this name alredy exists!',
      });
    }

    const updatedValue = await this.linkCategoryRepository.update(id, {
      name: payload.name,
    });

    return plainToInstance(LinkCategoryResponseDto, updatedValue);
  }

  async deleteCategory(categoryId: number): Promise<void> {
    await this.linkCategoryRepository.delete(categoryId);
  }
}
