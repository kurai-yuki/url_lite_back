import { Exclude, Expose } from 'class-transformer';

@Exclude()
export class LinkCategoryResponseDto {
  @Expose()
  id: number;

  @Expose()
  name: string;

  @Expose()
  createdBy: number;

  @Expose()
  linkCount: number;
}
