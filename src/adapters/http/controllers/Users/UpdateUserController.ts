import { FastifyReply, FastifyRequest } from "fastify";
import { PrismaUserRepository } from "../../../../infrastructure/repositories/PrismaUserRepository";
import { UpdateUserUseCase } from "../../../../application/use-cases/Users/UpdateUserUseCase";

export async function UpdateUserController(
  request: FastifyRequest<{
    Params: {
      id: string;
    };
  }>,
  reply: FastifyReply,
) {
  const repository = new PrismaUserRepository();
  const useCase = new UpdateUserUseCase(repository);

  await useCase.execute({
    id: request.params.id,
    ...(request.body as any),
  });

  return reply.status(200).send(request.body);
}
