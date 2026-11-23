import { Module } from '@nestjs/common';
import { LinkCategoryService } from './link-category.service';
import { LinkCategoryRepository } from './link-category.repository';
import { LinkCategoryController } from './link-category.controller';
import { UserModule } from '@/user/user.module';

@Module({
  imports: [UserModule],
  controllers: [LinkCategoryController],
  providers: [LinkCategoryService, LinkCategoryRepository],
  exports: [LinkCategoryService],
})
export class LinkCategoryModule {}
