import { FastifyReply, FastifyRequest } from "fastify";
import { PrismaUserRepository } from "../../../../infrastructure/repositories/PrismaUserRepository";
import { DeleteUserUseCase } from "../../../../application/use-cases/Users/DeleteUserUseCase";

export async function DeleteUserController(
  request: FastifyRequest<{
    Params: {
      id: string;
    };
  }>,
  reply: FastifyReply,
) {
  const repository = new PrismaUserRepository();
  const useCase = new DeleteUserUseCase(repository);

  await useCase.execute(request.params.id);

  return reply.status(200).send({ message: "User deleted successfully" });
}
