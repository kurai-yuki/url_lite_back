import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { UserService } from '@/user/user.service';
import { UsernameRequestDto } from '@/dtos/request/username.request.dto';
import { UserResponseDto } from '@/dtos/response/user.response.dto';

@Controller('user')
export class UserController {
  constructor(private userService: UserService) {}

  @Get(':username')
  async getUserByUsername(
    @Param() param: UsernameRequestDto,
  ): Promise<UserResponseDto> {
    return this.userService.getUserByUsername(param.username);
  }

  @Post()
  async createUser(@Body() body: UsernameRequestDto): Promise<UserResponseDto> {
    return this.userService.createUser(body.username);
  }
}
