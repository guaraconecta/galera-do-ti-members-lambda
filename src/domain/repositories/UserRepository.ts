import { UpdateUserDTO } from "../../application/dto/UpdateUserDTO";
import { User } from "../entities/User";

export interface UserRepository {
  create(user: User): Promise<void>;
  findById(id: string): Promise<User | null>;
  findByEmail(email: string): Promise<User | null>;
  update(data: UpdateUserDTO): Promise<void>;
  findAll(): Promise<User[]>;
  delete(id: string): Promise<void>;
}
