import { FastifyReply, FastifyRequest } from "fastify";
import { PrismaUserRepository } from "../../../../infrastructure/repositories/PrismaUserRepository";
import { CreateUserUseCase } from "../../../../application/use-cases/Users/CreateUserUseCase";
import { Address } from "../../../../domain/entities/Address";

export async function CreateUserController(
  request: FastifyRequest,
  reply: FastifyReply,
) {
  const body = request.body as {
    id: string;
    name: string;
    birthDate: string;
    occupation: string;
    address: Address;
    email: string;
  };
  const repository = new PrismaUserRepository();
  const useCase = new CreateUserUseCase(repository);
  const user = await useCase.execute(body);
  return reply.status(201).send(user);
}
