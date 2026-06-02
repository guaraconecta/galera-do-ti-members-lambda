import { Recruiter } from "../../../domain/entities/Recruiter";
import { RecruiterRepository } from "../../../domain/repositories/RecruiterRepository";

export class GetRecruitersUseCase {
  constructor(
    private readonly recruiterRepository: RecruiterRepository
  ) {}

  async execute(): Promise<Recruiter[]> {
    return this.recruiterRepository.findAll();
  }
}