import { UpdateRecruiterDTO } from "../../application/dto/UpdateRecruiterDTO";
import { Recruiter } from "../entities/Recruiter";

export interface RecruiterRepository {
  create(recruiter: Recruiter): Promise<void>;
  findById(id: string): Promise<Recruiter | null>;
  findByEmail(email: string): Promise<Recruiter | null>;
  update(data: UpdateRecruiterDTO): Promise<void>;
  findAll(): Promise<Recruiter[]>;
  delete(id: string): Promise<void>;
}
