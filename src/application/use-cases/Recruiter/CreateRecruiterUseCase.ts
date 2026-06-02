import { ulid } from "ulid";
import { Recruiter } from "../../../domain/entities/Recruiter";
import { RecruiterRepository } from "../../../domain/repositories/RecruiterRepository";

interface Request extends Recruiter {
  name: string;
  birthDate: string;
  occupation: string;
  companyName: string;
  companySize: number;
  companyIndustry: string;
  email: string;
}

export class CreateRecruiterUseCase {
  constructor(private recruiterRepository: RecruiterRepository) {}

  async execute(data: Request) {
    const userAlreadyExists = await this.recruiterRepository.findByEmail(data.email);

    if (userAlreadyExists) {
      throw new Error("User already exists");
    }

    const user = new Recruiter(
      ulid(),
      data.name,
      data.birthDate,
      data.occupation,
      data.address,
      data.companyName,
      data.companySize,
      data.companyIndustry,
      data.email,
    );

    await this.recruiterRepository.create(user);

    return user;
  }
}
