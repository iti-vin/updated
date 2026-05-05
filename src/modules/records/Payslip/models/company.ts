export interface ICompanyResponse {
  items: Items[];
  page: number;
  pageSize: number;
  pageCount: number;
  total: number;
}
export interface Items {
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
