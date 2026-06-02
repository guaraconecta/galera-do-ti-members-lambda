import { FastifyReply, FastifyRequest } from "fastify";
import { CreateRecruiterUseCase } from "../../../../application/use-cases/Recruiter/CreateRecruiterUseCase";
import { PrismaRecruiterRepository } from "../../../../infrastructure/repositories/PrismaRecruiterRepository";
import { CompanyAddress } from "@prisma/client";

export async function CreateRecruiterController(
  request: FastifyRequest,
  reply: FastifyReply,
) {
  const body = request.body as {
    id: string;
    name: string;
    birthDate: string;
    occupation: string;
    address: CompanyAddress;
    email: string;
    companyName: string;
    companySize: number;
    companyIndustry: string;
  };
  const repository = new PrismaRecruiterRepository();
  const useCase = new CreateRecruiterUseCase(repository);
  const user = await useCase.execute(body);
  return reply.status(201).send(user);
}
