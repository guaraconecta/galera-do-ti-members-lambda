export interface UpdateUserDTO {
  id: string;
  name?: string;
  birthDate?: string;
  occupation?: string;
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