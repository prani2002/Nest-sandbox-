import { Injectable } from '@nestjs/common';

@Injectable()
export class UsersService {
  users: {
    id: number;
    name: string;
    email: string;
    gender: string;
    isMarried: boolean;
  }[] = [
    {
      id: 1,
      name: 'John',
      email: 'john@gmail.com',
      gender: 'Male',
      isMarried: true,
    },
    {
      id: 2,
      name: 'Jane',
      email: 'jane@gmail.com',
      gender: 'Female',
      isMarried: false,
    },
    {
      id: 3,
      name: 'Bob',
      email: 'bob@gmail.com',
      gender: 'Male',
      isMarried: true,
    },
  ];
  getAllUsers() {
    return this.users;
  }
  getUserById(id: number) {
    return this.users.find((user) => user.id === id);
  }
  createUser(user: {
    id: number;
    name: string;
    email: string;
    gender: string;
    isMarried: boolean;
  }) {
    return this.users.push(user);
  }
}
