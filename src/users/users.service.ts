import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';

@Injectable()
export class UsersService {
  private users = [
    {
      id: 1,
      name: 'Shuxratov Firdavs',
      age: 21,
      email: 'firdavs@gmail.com',
      password: '123456',
    },
    {
      id: 2,
      name: 'Axliddinov Oyatulloh',
      age: 22,
      email: 'oyatulloh@gmail.com',
      password: '321564',
    },
    {
      id: 3,
      name: 'Abdullayev Nuriddin',
      age: 20,
      email: 'nuriddin@gmail.com',
      password: '124563',
    },
    {
      id: 4,
      name: 'Abduholiqov Kamron',
      age: 23,
      email: 'kamron@gmail.com',
      password: '231564',
    },
    {
      id: 5,
      name: "Ne'matov Yahyo",
      age: 19,
      email: 'yahyo@gmail.com',
      password: '564231',
    },
    {
      id: 6,
      name: 'Bahodirov Abdulloh',
      age: 24,
      email: 'abdulloh@gmail.com',
      password: '465321',
    },
    {
      id: 7,
      name: 'Faxriddinov Miraziz',
      age: 21,
      email: 'miraziz@gmail.com',
      password: '132654',
    },
    {
      id: 8,
      name: 'Yaminjonov Muhammadali',
      age: 22,
      email: 'muhammadali@gmail.com',
      password: '123654',
    },
    {
      id: 9,
      name: 'Jurayev Davron',
      age: 21,
      email: 'davron@gmail.com',
      password: '7777777',
    },
    {
      id: 10,
      name: 'Sheronov Akbarali',
      age: 23,
      email: 'akbarali1@gmail.com',
      password: '645312',
    },
    {
      id: 11,
      name: 'Saidmahamedov Akbarali',
      age: 22,
      email: 'akbarali2@gmail.com',
      password: '654321',
    },
  ];

  create(createUserDto: CreateUserDto) {
    const newUser = {
      id: this.users.length + 1,
      ...createUserDto,
    };

    this.users.push(newUser);

    return newUser;
  }

  findAll() {
    return this.users;
  }

  findOne(id: number) {
    const user = this.users.find((user) => user.id === id);

    if (!user) {
      throw new NotFoundException('User not found');
    }

    return user;
  }

  update(id: number, updateUserDto: UpdateUserDto) {
    const user = this.findOne(id);

    Object.assign(user, updateUserDto);

    return user;
  }
  replace(id: number, createUserDto: CreateUserDto) {
    const index = this.users.findIndex((user) => user.id === id);

    if (index === -1) {
      throw new NotFoundException('User not found');
    }

    const updatedUser = {
      id,
      ...createUserDto,
    };

    this.users[index] = updatedUser;

    return updatedUser;
  }

  remove(id: number) {
    const index = this.users.findIndex((user) => user.id === id);

    if (index === -1) {
      throw new NotFoundException('User not found');
    }

    const deletedUser = this.users[index];

    this.users.splice(index, 1);

    return {
      message: 'User deleted successfully',
      deletedUser,
    };
  }
}
