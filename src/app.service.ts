import { Injectable } from '@nestjs/common';
const arr: object[] = [];
@Injectable()
export class AppService {
  getAllUsers() {
    const users = arr;
    return users;
  }
}
