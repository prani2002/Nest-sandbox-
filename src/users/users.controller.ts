import {
  Body,
  Controller,
  DefaultValuePipe,
  Get,
  Param,
  ParseIntPipe,
  Post,
  Query,
} from '@nestjs/common';
import { UsersService } from './users.service';
import { CreateUserDto } from './dtos/create-user.dto';

@Controller('users')
export class UsersController {
  // constructor(private readonly usersService: UsersService) {}
  @Get()
  getAllUsers(
    @Query('limit', ParseIntPipe, DefaultValuePipe) limit: number,
    @Query('page', ParseIntPipe) page: any,
  ) {
    const usersService = new UsersService();
    // if (query?.gender) {
    //   return usersService
    //     .getAllUsers()
    //     .filter((user) => user.gender === query?.gender);
    // }
    console.log(limit, page);

    return usersService.getAllUsers();
  }
  @Get(':id')
  getUserById(@Param('id', ParseIntPipe) id: any) {
    const usersService = new UsersService();
    return usersService.getUserById(id);
  }
  @Post()
  createUser(@Body() user: any) {
    const usersService = new UsersService();
    usersService.createUser(user);
    return 'User created successfully';
  }
}
