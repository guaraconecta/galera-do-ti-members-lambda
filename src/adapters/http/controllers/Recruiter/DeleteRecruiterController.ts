import { FastifyReply, FastifyRequest } from "fastify";
import { PrismaRecruiterRepository } from "../../../../infrastructure/repositories/PrismaRecruiterRepository";
import { DeleteRecruiterUseCase } from "../../../../application/use-cases/Recruiter/DeleteRecruiterUseCase";

export async function DeleteRecruiterController(
  request: FastifyRequest<{
    Params: {
      id: string;
    };
  }>,
  reply: FastifyReply,
) {
  const repository = new PrismaRecruiterRepository();
  const useCase = new DeleteRecruiterUseCase(repository);

  await useCase.execute(request.params.id);

  return reply.status(200).send({ message: "User deleted successfully" });
}
