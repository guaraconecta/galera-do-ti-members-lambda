import { FastifyReply, FastifyRequest } from "fastify";
import { PrismaRecruiterRepository } from "../../../../infrastructure/repositories/PrismaRecruiterRepository";
import { GetRecruitersByEmailUseCase } from "../../../../application/use-cases/Recruiter/GetRecruitersByEmailUseCase";

interface GetUserByEmailParams {
  id: string;
}

export async function GetRecruiterByIdController(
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

  const repository = new PrismaRecruiterRepository();
  const useCase = new GetRecruitersByEmailUseCase(repository);

  const user = await useCase.execute(id);

  if (!user) {
    return reply.status(404).send({
      message: "User not found",
    });
  }

  return reply.status(200).send(user);
}