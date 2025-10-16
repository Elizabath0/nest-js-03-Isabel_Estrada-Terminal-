import { Controller, Get, Param } from '@nestjs/common';
import { UsersService } from './users.service';
import { User } from './users.repository';
import { get } from 'http';

@Controller('users')
export class UsersController {
    constructor(private readonly userService: UsersService) {}

        @Get()
        async getAllUsersControllers(): Promise<User[]> {
            return this.userService.getAllUsersService();
        }

        @Get('id/:id')
        async getUserByIdControllers(@Param('id')id: string): Promise<User | undefined> {
            return this.userService.getUserByIdService(id);
        }

        @Get('name/:name')
        async getUserByNameControllers(@Param('name') name: string): Promise<User | undefined> {
            return this.userService.getUserByNameService(name);
        }

}