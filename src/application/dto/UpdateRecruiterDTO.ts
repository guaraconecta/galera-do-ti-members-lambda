export interface UpdateRecruiterDTO {
    id: string;
    name?: string;
    birthDate?: string;
    occupation?: string;
    companyName?: string;
    companySize?: number;
    companyIndustry?: string;
    email?: string;
    address?: {
      street?: string;
      number?: string;
      city?: string;
      district?: string;
      zipCode?: string;
      state?: string;
      country?: string;
    };
  }