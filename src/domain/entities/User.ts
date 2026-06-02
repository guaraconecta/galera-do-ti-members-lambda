import { Address } from "./Address";

export class User {
  constructor(
    public readonly id: string,
    public name: string,
    public birthDate: string,
    public occupation: string,
    public address: Address | null,
    public email: string,
  ) {}
}
