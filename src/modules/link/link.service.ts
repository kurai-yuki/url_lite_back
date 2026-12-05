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
import { LinkCategoryResponseDto } from '@/dtos/response/link-category.response.dto';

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
    let linkCategory: LinkCategoryResponseDto;
    const user = await this.userService.getUserByUsername(payload.username);
    const baseUrl = EnvConfigService.get('FRONT_URL');

    if (!payload.linkCategoryId) {
      linkCategory = await this.getDefaultLinkCategory(user.id);
    } else {
      linkCategory = await this.linkCategoryService.getCategoryById(
        payload.linkCategoryId,
      );
    }

    while (true) {
      const alredyExists = await this.linkRepository.getById(id);

      if (!alredyExists) {
        break;
      }

      id = generateRandomLinkId();
    }

    try {
      const createdLink = await this.linkRepository.create({
        id,
        name: payload?.name,
        originalLink: payload.longLink,
        shortLink: `${baseUrl}/${id}`,
        createdBy: user.id,
        categoryId: linkCategory.id,
      });

      return plainToInstance(LinkResponseDto, createdLink);
    } catch (error) {
      throw new InternalServerErrorException('Erro ao tentar salvar link!', {
        cause: error,
      });
    }
  }

  async updateLinkName(id: string, name: string): Promise<LinkResponseDto> {
    await this.getLinkById(id);

    const data = this.linkRepository.update(id, { name });
    return plainToInstance(LinkResponseDto, data);
  }

  private async getDefaultLinkCategory(
    userId: number,
  ): Promise<LinkCategoryResponseDto> {
    const defaultCategoryName = 'Padrão';
    const linkCategories =
      await this.linkCategoryService.getCategoriesByUserId(userId);

    const defaultLinkCategory = linkCategories.find(
      (category) => category.name === defaultCategoryName,
    );

    if (!defaultLinkCategory) {
      const createdLinkCategory = await this.linkCategoryService.createCategory(
        {
          name: defaultCategoryName,
          userId,
        },
      );

      return createdLinkCategory;
    }

    return defaultLinkCategory;
  }

  async deleteLinkById(id: string): Promise<void> {
    await this.getLinkById(id);

    await this.linkRepository.delete(id);
  }
}
