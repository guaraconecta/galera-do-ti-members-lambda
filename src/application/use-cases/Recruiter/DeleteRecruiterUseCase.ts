import { UserRepository } from "../../../domain/repositories/UserRepository";

export class DeleteRecruiterUseCase {
  constructor(
    private readonly repository: UserRepository
  ) {}

  async execute(id: string) {
    await this.repository.delete(id);
  }
}