import { Exclude, Expose } from 'class-transformer';
import { IsNotEmpty, IsNumber, IsOptional, IsString } from 'class-validator';

@Exclude()
export class CreateLinkRequestDto {
  @IsString()
  @IsNotEmpty()
  @Expose()
  url: string;

  @IsNumber()
  @IsNotEmpty()
  @Expose()
  userId: number;

  @IsNumber()
  @IsNotEmpty()
  @IsOptional()
  @Expose()
  linkCategoryId?: number;

  @IsString()
  @IsOptional()
  @IsNotEmpty()
  @Expose()
  name?: string;
}
