import { CompanyAddress } from "./CompanyAddress";

export class Recruiter {
  constructor(
    public readonly id: string,
    public name: string,
    public birthDate: string,
    public occupation: string,
    public address: CompanyAddress | null,
    public companyName: string,
    public companySize: number,
    public companyIndustry: string,
    public email: string,
  ) {}
}
