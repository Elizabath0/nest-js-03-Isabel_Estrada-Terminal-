import { Injectable } from "@nestjs/common";

export interface User {
    id: string;
    name: string;
    email: string;
}

@Injectable()
export class UsersRepository {
    private users: User[] = [
        {
            id: "1",
            name: 'Keiner',
            email: 'Keiner@gmail.com'
        },
        {
            id: "2",
            name: 'Isabel',
            email: 'Isabel@gmail.com'
        },
        {
            id: "3",
            name: 'Dora',
            email: 'Dora@gmail.com'
        },{
            id: "4",
            name: 'Helena',
            email: 'Helena@gmail.com'
        },
        
    ]
    async getAllUserRepository(): Promise<User[]> {
        return [...this.users];
    }

    async getUserByIdRepository(id: string): Promise<User | undefined> {
        const user = this.users.find(user => user.id === id);
        return user ? {...user}: undefined;
    }

    async getUserByName(name: string): Promise<User | undefined> {
        const user = this.users.find(user => user.name === name);
        return user ? {...user} : undefined;
    }


}
