import {
  Injectable,
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import { LinkRepository } from '@/link/link.repository';
import { EnvConfigService } from '@/configs/env-config.service';
import { CreateLinkRequestDto } from '@/dtos/request/create-link.request.dto';
import { UserService } from '@/user/user.service';
import { instanceToPlain, plainToInstance } from 'class-transformer';
import { LinkResponseDto } from '@/dtos/response/link.response.dto';
import { GetLinksByFilterRequestDto } from '@/dtos/request/get-links-by-filter.request.dto';
import { generateRandomLinkId } from '../../utils';
import { LinkCategoryService } from '@/link-category/link-category.service';

@Injectable()
export class LinkService {
  constructor(
    private linkRepository: LinkRepository,
    private userService: UserService,
    private linkCategoryService: LinkCategoryService,
  ) {}

  async filter(
    payload: GetLinksByFilterRequestDto,
  ): Promise<LinkResponseDto[]> {
    const filters = instanceToPlain(payload, { exposeUnsetFields: false });

    const links = await this.linkRepository.filter(filters);

    return plainToInstance(LinkResponseDto, links);
  }

  async getLinkById(id: string): Promise<LinkResponseDto> {
    const link = await this.linkRepository.getById(id);

    if (!link) {
      throw new NotFoundException('Link não encontrado!', {
        description: 'Link with this id was not found!',
      });
    }

    return plainToInstance(LinkResponseDto, link);
  }

  async createShortLink(
    payload: CreateLinkRequestDto,
  ): Promise<LinkResponseDto> {
    let id = generateRandomLinkId();
    let categoryId = payload.categoryId;
    const user = await this.userService.getUserByUsername(payload.username);
    const baseUrl = EnvConfigService.get('FRONT_URL');

    if (!categoryId) {
      await this.createDefaultCategoryIfNotExists(user.id);
      categoryId = 1;
    }

    await this.linkCategoryService.getCategoryById(categoryId);

    while (true) {
      const alredyExists = await this.linkRepository.getById(id);

      if (!alredyExists) {
        break;
      }

      id = generateRandomLinkId();
    }

    const link = {
      id,
      originalLink: payload.longLink,
      shortLink: `${baseUrl}/${id}`,
      createdBy: user.id,
      categoryId: categoryId,
    };

    try {
      await this.linkRepository.create(link);

      return link;
    } catch (error) {
      throw new InternalServerErrorException('Erro ao tentar salvar link!', {
        cause: error,
      });
    }
  }

  private async createDefaultCategoryIfNotExists(
    userId: number,
  ): Promise<void> {
    const categories =
      await this.linkCategoryService.getCategoriesByUserId(userId);

    const userHasCategory = categories.length > 0;

    if (!userHasCategory) {
      await this.linkCategoryService.createCategory({
        name: 'Padrão',
        userId,
      });
    }
  }

  async deleteLinkById(id: string): Promise<void> {
    await this.getLinkById(id);

    await this.linkRepository.delete(id);
  }
}
