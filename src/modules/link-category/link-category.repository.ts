import { BaseRepository } from '@/configs/database/base-repository';
import { LINK_CATEGORY_TABLE } from '@/configs/database/database-constants';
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
}
