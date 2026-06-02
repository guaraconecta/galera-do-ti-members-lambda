import { UserRepository } from "../../../domain/repositories/UserRepository";

export class DeleteUserUseCase {
  constructor(
    private readonly repository: UserRepository
  ) {}

  async execute(id: string) {
    await this.repository.delete(id);
  }
}