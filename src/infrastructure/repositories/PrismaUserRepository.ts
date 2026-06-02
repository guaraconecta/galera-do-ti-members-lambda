import { UpdateUserDTO } from "../../application/dto/UpdateUserDTO";
import { Address } from "../../domain/entities/Address";
import { User } from "../../domain/entities/User";
import { UserRepository } from "../../domain/repositories/UserRepository";
import { prisma } from "../database/prisma";

export class PrismaUserRepository implements UserRepository {
  async create(user: User): Promise<void> {
    await prisma.user.create({
      data: {
        id: user.id,
        name: user.name,
        birthDate: user.birthDate,
        occupation: user.occupation,
        email: user.email,
        address: user.address
          ? {
              create: {
                street: user.address.street,
                number: user.address.number,
                city: user.address.city,
                district: user.address.district,
                zipCode: user.address.zipCode,
                state: user.address.state,
                country: user.address.country,
              },
            }
          : undefined,
      },
    });
  }

  async findByEmail(email: string): Promise<User | null> {
    const user = await prisma.user.findUnique({
      where: { email },
      include: {
        address: true,
      },
    });

    if (!user) {
      return null;
    }

    return new User(
      user.id,
      user.name,
      user.birthDate,
      user.occupation,
      user.address
        ? new Address(
            user.address.street,
            user.address.number,
            user.address.city,
            user.address.district,
            user.address.zipCode,
            user.address.state,
            user.address.country,
          )
        : null,
      user.email,
    );
  }

  async findById(id: string): Promise<User | null> {
    console.log("findByEmail:", id);
    const user = await prisma.user.findUnique({
      where: {
        id,
      },
      include: {
        address: true,
      },
    });

    if (!user) {
      return null;
    }

    return new User(
      user.id,
      user.name,
      user.birthDate,
      user.occupation,
      user.address
        ? new Address(
            user.address.street,
            user.address.number,
            user.address.city,
            user.address.district,
            user.address.zipCode,
            user.address.state,
            user.address.country,
          )
        : null,
      user.email,
    );
  }

  async findAll(): Promise<User[]> {
    const users = await prisma.user.findMany({
      include: {
        address: true,
      },
    });

    return users.map(
      (user) =>
        new User(
          user.id,
          user.name,
          user.birthDate,
          user.occupation,
          user.address,
          user.email,
        ),
    );
  }

  async update(data: UpdateUserDTO): Promise<void> {
    await prisma.user.update({
      where: {
        id: data.id,
      },
      data: {
        name: data.name,
        birthDate: data.birthDate,
        occupation: data.occupation,
        email: data.email,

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

    await prisma.user.delete({
      where: {
        id,
      },
    });
  }
}
