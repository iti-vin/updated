import apiService from "@/services/http";
import { COMPANY_URL } from "./urls";
import { useQuery } from "@tanstack/react-query";

export interface CompanyResponse {
  id: number;
  guid: string;
  code: Code;
  name: Name;
  contact: Contact;
  address: Address;
  identification: Identification;
  description: string;
  authorizedRepresentativeName: string;
  withholdingAgentName: string;
  bankAccountNo: string;
  isActive: boolean;
  logo: string;
}

interface Identification {
  tinNo: string;
  sssNo: string;
  phicNo: string;
  rdoCode: string;
}

interface Address {
  fullAddress: string;
  street: string;
  city: string;
  zipCode: string;
  countryCode: string;
}

interface Contact {
  contactNo: string;
  email: string;
}

interface Name {
  businessName: string;
  firstBusinessName: string;
  secondBusinessName: string;
  shortName: string;
}

interface Code {
  generalCode: string;
  externalCode: string;
}

export const fetchCompany = async (id: number): Promise<CompanyResponse> => {
  return await apiService.get<CompanyResponse>(`${COMPANY_URL}/${id}`);
};

export const useCompanyByIdQuery = (id: number) => {
  return useQuery<CompanyResponse | null>({
    queryKey: ["company", id],
    queryFn: () => fetchCompany(id),
    enabled: !!id,
  });
};
