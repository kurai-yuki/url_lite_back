import { Exclude, Expose } from 'class-transformer';
import { IsOptional, IsString } from 'class-validator';

@Exclude()
export class GetLinksByFilterRequestDto {
  @IsString()
  @IsOptional()
  @Expose()
  createdBy?: number;

  @IsString()
  @IsOptional()
  @Expose()
  categoryId?: number;
}
