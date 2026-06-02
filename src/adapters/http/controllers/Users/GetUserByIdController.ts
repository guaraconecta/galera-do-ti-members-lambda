import { FastifyReply, FastifyRequest } from "fastify";

import { PrismaUserRepository } from "../../../../infrastructure/repositories/PrismaUserRepository";
import { GetUsersByEmailUseCase } from "../../../../application/use-cases/Users/GetUsersByEmailUseCase";

interface GetUserByEmailParams {
  id: string;
}

export async function GetUserByIdController(
  request: FastifyRequest<{
    Params: GetUserByEmailParams;
  }>,
  reply: FastifyReply,
) {
  const { id } = request.params;

  if (!id) {
    return reply.status(400).send({
      message: "Id is required",
    });
  }

  const repository = new PrismaUserRepository();
  const useCase = new GetUsersByEmailUseCase(repository);

  const user = await useCase.execute(id);

  if (!user) {
    return reply.status(404).send({
      message: "User not found",
    });
  }

  return reply.status(200).send(user);
}