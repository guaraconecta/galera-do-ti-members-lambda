import { FastifyReply, FastifyRequest } from "fastify";

import { PrismaUserRepository } from "../../../../infrastructure/repositories/PrismaUserRepository";
import { GetUsersUseCase } from "../../../../application/use-cases/Users/GetUsersUseCase";

export async function GetUsersController(
  request: FastifyRequest,
  reply: FastifyReply
) {
  const repository = new PrismaUserRepository();

  const useCase = new GetUsersUseCase(
    repository
  );

  const users = await useCase.execute();

  return reply.status(200).send(users);
}