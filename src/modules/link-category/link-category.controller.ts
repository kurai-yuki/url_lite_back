import { Body, Controller, Delete, Get, Param, Post } from '@nestjs/common';
import { LinkCategoryService } from './link-category.service';
import { LinkCategoryResponseDto } from '@/dtos/response/link-category.response.dto';
import { CreateLinkCategoryRequestDto } from '@/dtos/request/create-link-category.request.dto';
import { IdRequestDto } from '@/dtos/request/id.request.dto';

@Controller('link-category')
export class LinkCategoryController {
  constructor(private linkCategoryService: LinkCategoryService) {}

  @Get('/user/:id')
  async getCategoriesByUserId(
    @Param() param: IdRequestDto,
  ): Promise<LinkCategoryResponseDto[]> {
    return this.linkCategoryService.getCategoriesByUserId(param.id);
  }

  @Get(':id')
  async getCategoryById(
    @Param() param: IdRequestDto,
  ): Promise<LinkCategoryResponseDto> {
    return this.linkCategoryService.getCategoryById(param.id);
  }

  @Post()
  async createCategory(
    @Body() body: CreateLinkCategoryRequestDto,
  ): Promise<void> {
    return this.linkCategoryService.createCategory(body);
  }

  @Delete(':id')
  async deleteCategoryById(@Param() params: IdRequestDto): Promise<void> {
    return this.linkCategoryService.deleteCategory(params.id);
  }
}
