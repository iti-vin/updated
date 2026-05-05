import apiService from "@/services/http";
import { useQuery } from "@tanstack/react-query";

export interface CompanyResponse {
  items: CompanyItems[];
  page: number;
  pageSize: number;
  pageCount: number;
  total: number;
}
export interface CompanyItems {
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
interface Code {
  generalCode: string;
  externalCode: string;
}

interface Name {
  businessName: string;
  firstBusinessName: string;
  secondBusinessName: string;
  shortName: string;
}
interface Contact {
  contactNo: string;
  email: string;
}
interface Address {
  fullAddress: string;
  street: string;
  city: string;
  zipCode: string;
  countryCode: string;
}
interface Identification {
  tinNo: string;
  sssNo: string;
  phicNo: string;
  rdoCode: string;
}
export const AddressValues: Address = {
  fullAddress: "",
  street: "",
  city: "",
  zipCode: "",
  countryCode: "",
};
export const NameValues: Name = {
  businessName: "",
  firstBusinessName: "",
  secondBusinessName: "",
  shortName: "",
};
export const CodeValues: Code = {
  generalCode: "",
  externalCode: "",
};
export const IdentificationValues: Identification = {
  tinNo: "",
  sssNo: "",
  phicNo: "",
  rdoCode: "",
};
export const ContactValues: Contact = {
  contactNo: "",
  email: "",
};
export const CompanyItemsValues: CompanyItems = {
  id: 0,
  guid: "",
  code: CodeValues,
  name: NameValues,
  contact: ContactValues,
  address: AddressValues,
  identification: IdentificationValues,
  description: "",
  authorizedRepresentativeName: "",
  withholdingAgentName: "",
  bankAccountNo: "",
  isActive: false,
  logo: "",
};
export const fetchCompanyList = async (
  page: number,
  pageSize?: number,
  filterType?: string,
  search?: string
): Promise<CompanyResponse> => {
  const params: Record<string, any> = {};
  if (page && page >= 1) params.Page;

  if (pageSize && pageSize > 0) params.PageSize = pageSize;

  if (filterType && search) {
    params[filterType] = search;
  }

  const response = await apiService.get<CompanyResponse>("maintenance/company", { params });
  return response;
};

export const useCompanyByIdQuery = (id: number) => {
  return useQuery<CompanyItems | null>({
    queryKey: ["company", id],
    queryFn: async () => {
      const response = await fetchCompanyList(id);
      return response.items.find((item) => item.id === id) ?? null;
    },
    enabled: !!id,
  });
};
