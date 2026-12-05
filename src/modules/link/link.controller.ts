import { CreateLinkRequestDto } from '@/dtos/request/create-link.request.dto';
import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import { LinkService } from '@/link/link.service';
import { LinkIdRequestDto } from '@/dtos/request/link-id.request.dto';
import { LinkResponseDto } from '@/dtos/response/link.response.dto';
import { GetLinksByFilterRequestDto } from '@/dtos/request/get-links-by-filter.request.dto';
import { updateLinkName } from '@/dtos/request/update-link-name.dto';

@Controller('link')
export class LinkController {
  constructor(private linkService: LinkService) {}

  @Get()
  async getLinksByFilter(
    @Query() params: GetLinksByFilterRequestDto,
  ): Promise<LinkResponseDto[]> {
    return this.linkService.filter(params);
  }

  @Get(':id')
  async getLinkById(
    @Param() param: LinkIdRequestDto,
  ): Promise<LinkResponseDto> {
    return this.linkService.getLinkById(param.id);
  }

  @Post()
  async createShortLink(
    @Body() body: CreateLinkRequestDto,
  ): Promise<LinkResponseDto> {
    return this.linkService.createShortLink(body);
  }

  @Patch(':id')
  async updateLinkName(
    @Param() param: LinkIdRequestDto,
    @Body() body: updateLinkName,
  ): Promise<LinkResponseDto> {
    return this.linkService.updateLinkName(param.id, body.name);
  }

  @Delete(':id')
  async deleteLink(@Param() param: LinkIdRequestDto): Promise<void> {
    return this.linkService.deleteLinkById(param.id);
  }
}
