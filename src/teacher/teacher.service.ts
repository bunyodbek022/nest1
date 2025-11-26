import { Injectable, NotFoundException } from '@nestjs/common';
import { readFileSync, writeFileSync } from 'fs';
import { join } from 'path';
import { Teacher, OptionalTeacher } from 'src/types';

@Injectable()
export class TeacherService {
  private filePath = join(process.cwd(), 'src', 'db', 'teacher.json');

  private readData(): Teacher[] {
    const data = readFileSync(this.filePath, 'utf-8');
    return JSON.parse(data) as Teacher[];
  }

  private writeData(data: Teacher[]) {
    writeFileSync(this.filePath, JSON.stringify(data, null, 2));
  }
  create(teacher: Teacher) {
    const users: Teacher[] = this.readData();
    const newId = users.length ? users[users.length - 1].id + 1 : 1;
    const newUser = { ...teacher, id: newId };
    users.push(newUser);
    this.writeData(users);
    return { success: true, message: 'Teacher created successfully' };
  }

  findAll() {
    const users: Teacher[] = this.readData();
    return users;
  }

  findOne(id: number) {
    const users: Teacher[] = this.readData();
    const user = users.find((obj) => obj.id === id);
    if (!user) {
      throw NotFoundException;
    }
    return { success: true, data: user };
  }
  update(data: OptionalTeacher) {
    const users: Teacher[] = this.readData();
    const index = users.findIndex((obj) => obj.id === data.id);
    if (index === -1) {
      return { message: 'Teacher not found' };
    }
    users[index] = {
      ...users[index],
      ...data,
    };
    this.writeData(users);
    return { success: true, message: 'Teacher updated', data: users[index] };
  }

  remove(id: number) {
    const users: Teacher[] = this.readData();
    const index = users.findIndex((obj) => obj.id === id);
    users.splice(index, 1);
    this.writeData(users);
    return { success: true, message: 'Teacher deleted' };
  }
}
