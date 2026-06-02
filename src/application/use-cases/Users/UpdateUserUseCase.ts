import { UserRepository } from "../../../domain/repositories/UserRepository";
import { UpdateUserDTO } from "../../dto/UpdateUserDTO";

export class UpdateUserUseCase {
  constructor(private readonly repository: UserRepository) {}

  async execute(data: UpdateUserDTO) {
    await this.repository.update(data);
  }
}
