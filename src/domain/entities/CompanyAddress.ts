export class CompanyAddress {
    constructor(
      public readonly street: string,
      public readonly number: string,
      public readonly city: string,
      public readonly district: string,
      public readonly zipCode: string,
      public readonly state: string,
      public readonly country: string
    ) {}
  }