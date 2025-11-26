import { Injectable } from '@nestjs/common';
import { CreateStudentDto } from './dto/create-student.dto';
import { UpdateStudentDto } from './dto/update-student.dto';
import { readFileSync, writeFileSync } from 'fs';
import { join } from 'path';

@Injectable()
export class StudentService {
  private filePath = join(process.cwd(), 'src', 'db', 'teacher.json');

  private readData(): CreateStudentDto[] {
    const data = readFileSync(this.filePath, 'utf-8');
    return JSON.parse(data) as CreateStudentDto[];
  }
  private writeData(data: CreateStudentDto[]) {
    writeFileSync(this.filePath, JSON.stringify(data, null, 2));
  }
  create(createStudentDto: CreateStudentDto) {
    const users = this.readData();
    const newId = users.length ? users[users.length - 1].id + 1 : 1;
    const newUser = { ...createStudentDto, id: newId };
    users.push(newUser);
    this.writeData(users);
    return { success: true, message: 'Student created successfully' };
  }

  findAll() {
    const users = this.readData();
    if (!users) {
      return { success: false, message: `Users not found` };
    }
    return { success: true, data: users };
  }

  findOne(id: number) {
    const users = this.readData();
    const user = users.find((obj) => obj.id === id);
    if (!user) return { success: false, message: `User not found` };
    return { success: true, data: user };
  }

  update(id: number, updateStudentDto: UpdateStudentDto) {
    const users = this.readData();
    const index = users.findIndex((obj) => obj.id == id);
    if (index === -1) {
      return { success: false, message: 'Student not found' };
    }
    users[index] = { ...users[index], ...updateStudentDto };
    this.writeData(users);

    return {
      success: true,
      message: 'Student updated successfully',
      data: users[index],
    };
  }

  remove(id: number) {
    const users = this.readData();
    const index = users.findIndex((u) => u.id === id);

    if (index === -1) {
      return { success: false, message: 'Student not found' };
    }

    const updatedUsers = users.filter((u) => u.id !== id);

    this.writeData(updatedUsers);
    return { success: true, message: 'Student removed' };
  }
}
