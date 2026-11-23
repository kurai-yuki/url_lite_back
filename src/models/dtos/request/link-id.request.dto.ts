import { Exclude, Expose } from 'class-transformer';
import { IsNotEmpty, IsString } from 'class-validator';

@Exclude()
export class LinkIdRequestDto {
  @IsString()
  @IsNotEmpty()
  @Expose()
  id: string;
}
