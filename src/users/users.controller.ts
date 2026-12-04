import { Body, Controller, Put } from '@nestjs/common';
import { UsersService } from './users.service.js';
import { ChangeUserPasswordDto } from './DTO/change-user-password.dto.js';

@Controller('users')
export class UsersController {
    constructor(private usersService: UsersService) {}

  @Put('change-password')
  changePassword(@Body() payload: ChangeUserPasswordDto) {
    return this.usersService.changePassword(payload);
  }
}
