import { BaseRepository } from '@/configs/database/base-repository';
import {
  LINK_CATEGORY_TABLE,
  LINK_TABLE,
} from '@/configs/database/database-constants';
import { CreateLinkCategoryRequestDto } from '@/dtos/request/create-link-category.request.dto';
import { LinkCategory } from '@/entities/link-category';

export class LinkCategoryRepository extends BaseRepository<LinkCategory> {
  protected tableName: string = LINK_CATEGORY_TABLE;

  async getCategoryByUserId(userId: number): Promise<LinkCategory[]> {
    return this.database(this.tableName)
      .select()
      .where('createdBy', '=', userId);
  }

  async getCategoryByName(
    params: CreateLinkCategoryRequestDto,
  ): Promise<LinkCategory> {
    return this.database(this.tableName)
      .select()
      .where('name', '=', params.name)
      .andWhere('createdBy', '=', params.userId)
      .first();
  }

  async getLinkCount(id: number): Promise<number> {
    const response = await this.database(`${this.tableName} as lc`)
      .count()
      .join(`${LINK_TABLE} as l`, 'l.categoryId', '=', 'lc.id')
      .where('lc.id', id)
      .first();

    return Number(response?.count);
  }

  async getMultipleLinksCount(
    ids: number[],
  ): Promise<Record<string, number>[]> {
    return this.database(`${this.tableName} as lc`)
      .whereIn('lc.id', ids)
      .select('lc.id')
      .select(
        this.database(`${LINK_TABLE} as l`)
          .count('*')
          .whereRaw('l.category_id = lc.id')
          .as('count'),
      );
  }
}
