import { FastifyReply, FastifyRequest } from "fastify";
import { PrismaRecruiterRepository } from "../../../../infrastructure/repositories/PrismaRecruiterRepository";
import { GetRecruitersUseCase } from "../../../../application/use-cases/Recruiter/GetRecruiterUseCase";

export async function GetRecruitersController(
  request: FastifyRequest,
  reply: FastifyReply
) {
  const repository = new PrismaRecruiterRepository();

  const useCase = new GetRecruitersUseCase(
    repository
  );

  const users = await useCase.execute();

  return reply.status(200).send(users);
}