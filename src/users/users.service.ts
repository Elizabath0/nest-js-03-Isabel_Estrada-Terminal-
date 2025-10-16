import { Injectable } from '@nestjs/common';
import { UsersRepository, User } from './users.repository';

@Injectable()
export class UsersService {
    constructor(private readonly usersRepository: UsersRepository) {}

    async getAllUsersService():Promise<User[]>{
        return this.usersRepository.getAllUserRepository();
    }
    async getUserByIdService(id: string): Promise<User | undefined> {
        return this.usersRepository.getUserByIdRepository(id);
    }

    async getUserByNameService(name: string): Promise<User | undefined> {
    return this.usersRepository.getUserByName(name);
    }
}
   /*nest g controller users --no-spec */