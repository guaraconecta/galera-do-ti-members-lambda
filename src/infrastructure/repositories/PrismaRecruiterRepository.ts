import { UpdateRecruiterDTO } from "../../application/dto/UpdateRecruiterDTO";
import { CompanyAddress } from "../../domain/entities/CompanyAddress";
import { Recruiter } from "../../domain/entities/Recruiter";
import { RecruiterRepository } from "../../domain/repositories/RecruiterRepository";
import { prisma } from "../database/prisma";

export class PrismaRecruiterRepository implements RecruiterRepository {
  async create(recruiter: Recruiter): Promise<void> {
    await prisma.recruiter.create({
      data: {
        id: recruiter.id,
        name: recruiter.name,
        birthDate: recruiter.birthDate,
        occupation: recruiter.occupation,
        email: recruiter.email,
        companyName: recruiter.companyName,
        companySize: recruiter.companySize,
        companyIndustry: recruiter.companyIndustry,
        address: recruiter.address
          ? {
              create: {
                street: recruiter.address.street,
                number: recruiter.address.number,
                city: recruiter.address.city,
                district: recruiter.address.district,
                zipCode: recruiter.address.zipCode,
                state: recruiter.address.state,
                country: recruiter.address.country,
              },
            }
          : undefined,
      },
    });
  }

  async findByEmail(email: string): Promise<Recruiter | null> {
    const recruiter = await prisma.recruiter.findUnique({
      where: { email },
      include: {
        address: true,
      },
    });

    if (!recruiter) {
      return null;
    }

    return new Recruiter(
      recruiter.id,
      recruiter.name,
      recruiter.birthDate,
      recruiter.occupation,
      recruiter.address
        ? new CompanyAddress(
            recruiter.address.street,
            recruiter.address.number,
            recruiter.address.city,
            recruiter.address.district,
            recruiter.address.zipCode,
            recruiter.address.state,
            recruiter.address.country,
          )
        : null,
      recruiter.companyName,
      recruiter.companySize,
      recruiter.companyIndustry,
      recruiter.email,
    );
  }

  async findById(id: string): Promise<Recruiter | null> {
    console.log("findByEmail:", id);
    const recruiter = await prisma.recruiter.findUnique({
      where: {
        id,
      },
      include: {
        address: true,
      },
    });

    if (!recruiter) {
      return null;
    }

    return new Recruiter(
      recruiter.id,
      recruiter.name,
      recruiter.birthDate,
      recruiter.occupation,
      recruiter.address
        ? new CompanyAddress(
            recruiter.address.street,
            recruiter.address.number,
            recruiter.address.city,
            recruiter.address.district,
            recruiter.address.zipCode,
            recruiter.address.state,
            recruiter.address.country,
          )
        : null,
      recruiter.companyName,
      recruiter.companySize,
      recruiter.companyIndustry,
      recruiter.email,
    );
  }

  async findAll(): Promise<Recruiter[]> {
    const recruiters = await prisma.recruiter.findMany({
      include: {
        address: true,
      },
    });

    return recruiters.map(
      (recruiter) =>
        new Recruiter(
          recruiter.id,
          recruiter.name,
          recruiter.birthDate,
          recruiter.occupation,
          recruiter.address,
          recruiter.companyName,
          recruiter.companySize,
          recruiter.companyIndustry,
          recruiter.email,
        ),
    );
  }

  async update(data: UpdateRecruiterDTO): Promise<void> {
    await prisma.recruiter.update({
      where: {
        id: data.id,
      },
      data: {
        name: data.name,
        birthDate: data.birthDate,
        occupation: data.occupation,
        email: data.email,
        companyName: data.companyName,
        companySize: data.companySize,
        companyIndustry: data.companyIndustry,
        address: data.address
          ? {
              upsert: {
                create: {
                  street: data.address.street ?? "",
                  number: data.address.number ?? "",
                  city: data.address.city ?? "",
                  district: data.address.district ?? "",
                  zipCode: data.address.zipCode ?? "",
                  state: data.address.state ?? "",
                  country: data.address.country ?? "",
                },
                update: {
                  street: data.address.street,
                  number: data.address.number,
                  city: data.address.city,
                  district: data.address.district,
                  zipCode: data.address.zipCode,
                  state: data.address.state,
                  country: data.address.country,
                },
              },
            }
          : undefined,
      },
    });
  }

  async delete(id: string): Promise<void> {
    await prisma.address.deleteMany({
      where: {
        userId: id,
      },
    });

    await prisma.recruiter.delete({
      where: {
        id,
      },
    });
  }
}
