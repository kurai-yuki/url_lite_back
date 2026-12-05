import { Exclude, Expose } from 'class-transformer';
import { IsNotEmpty, IsString } from 'class-validator';

@Exclude()
export class updateLinkName {
  @IsString()
  @IsNotEmpty()
  @Expose()
  name: string;
}
