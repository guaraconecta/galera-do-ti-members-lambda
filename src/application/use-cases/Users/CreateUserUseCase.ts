import { ulid } from "ulid";
import { User } from "../../../domain/entities/User";
import { UserRepository } from "../../../domain/repositories/UserRepository";

interface Request extends User {
  name: string;
  email: string;
}

export class CreateUserUseCase {
  constructor(private userRepository: UserRepository) {}

  async execute(data: Request) {
    const userAlreadyExists = await this.userRepository.findByEmail(data.email);

    if (userAlreadyExists) {
      throw new Error("User already exists");
    }

    const user = new User(
      ulid(),
      data.name,
      data.birthDate,
      data.occupation,
      data.address,
      data.email,
    );

    await this.userRepository.create(user);

    return user;
  }
}
