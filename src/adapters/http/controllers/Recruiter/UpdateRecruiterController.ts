import { FastifyReply, FastifyRequest } from "fastify";
import { PrismaRecruiterRepository } from "../../../../infrastructure/repositories/PrismaRecruiterRepository";
import { UpdateRecruiterUseCase } from "../../../../application/use-cases/Recruiter/UpdateRecruiterUseCase";

export async function UpdateRecruiterController(
  request: FastifyRequest<{
    Params: {
      id: string;
    };
  }>,
  reply: FastifyReply,
) {
  const repository = new PrismaRecruiterRepository();
  const useCase = new UpdateRecruiterUseCase(repository);

  await useCase.execute({
    id: request.params.id,
    ...(request.body as any),
  });

  return reply.status(200).send(request.body);
}
