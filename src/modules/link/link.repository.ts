import { BaseRepository } from '@/configs/database/base-repository';
import { LINK_TABLE } from '@/configs/database/database-constants';
import { GetLinksByFilterRequestDto } from '../../models/dtos/request/get-links-by-filter.request.dto';
import { Link } from '../../models/entities/link';
import { Injectable } from '@nestjs/common';

@Injectable()
export class LinkRepository extends BaseRepository<Link> {
  protected tableName: string = LINK_TABLE;

  async filter(filters: GetLinksByFilterRequestDto): Promise<Link[]> {
    const hasFilters = Object.keys.length > 0;

    if (hasFilters) {
      return this.database(this.tableName).select().where(filters);
    }

    return this.database(this.tableName).select();
  }
}
