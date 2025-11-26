export interface Teacher {
  id: number;
  name: string;
  age: number;
}
export interface OptionalTeacher extends Partial<Teacher> {
  name?: string;
  age?: number;
}
