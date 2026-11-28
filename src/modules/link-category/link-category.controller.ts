import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
} from '@nestjs/common';
import { LinkCategoryService } from './link-category.service';
import { LinkCategoryResponseDto } from '@/dtos/response/link-category.response.dto';
import { CreateLinkCategoryRequestDto } from '@/dtos/request/create-link-category.request.dto';
import { IdRequestDto } from '@/dtos/request/id.request.dto';
import { UpdateLinkCategoryRequestDto } from '@/dtos/request/update-link-category.request.dto';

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
  ): Promise<LinkCategoryResponseDto> {
    return this.linkCategoryService.createCategory(body);
  }

  @Patch(':id')
  async updateCategory(
    @Param() params: IdRequestDto,
    @Body() body: UpdateLinkCategoryRequestDto,
  ): Promise<LinkCategoryResponseDto> {
    return this.linkCategoryService.updateLinkCategory(params.id, body);
  }

  @Delete(':id')
  async deleteCategoryById(@Param() params: IdRequestDto): Promise<void> {
    return this.linkCategoryService.deleteCategory(params.id);
  }
}
