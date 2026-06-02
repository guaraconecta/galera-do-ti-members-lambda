import { RecruiterRepository } from "../../../domain/repositories/RecruiterRepository";
import { UpdateRecruiterDTO } from "../../dto/UpdateRecruiterDTO";

export class UpdateRecruiterUseCase {
  constructor(private readonly repository: RecruiterRepository) {}

  async execute(data: UpdateRecruiterDTO) {
    await this.repository.update(data);
  }
}
