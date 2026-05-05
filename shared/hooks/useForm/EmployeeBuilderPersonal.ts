import { useForm } from "@mantine/form";

export interface EmloyeeBuilderPersonalPayload {
  NameEmployee: Name;
  BasicPersonal: BasicPersonal;
  AddressInformation: AddressInformation;
  Code: string;
  Guid: string;
  IsComplete: boolean;
}

interface AddressInformation {
  Addresses: Addresses[];
}

interface Addresses {
  unit: string;
  street: string;
  subdivision: string;
  barangay: string;
  city: string;
  zipCode: {
    id: number;
    name: string;
  };
  landline: string;
  mobileNo: string;
  isPermanent: boolean;
}

interface BasicPersonal {
  Nationality: LookupProps;
  Citizenship: LookupProps;
  BirthDate: string;
  BirthPlace: string;
  Gender: LookupProps;
  BloodType: LookupProps;
  CivilStatus: LookupProps;
  Religion: LookupProps;
  Weight: string;
  Height: string;
  MobileNo: string;
  TelephoneNo: string;
  Email: string;
}
interface Name {
  LastName: string;
  FirstName: string;
  MiddleName: string;
  Suffix: string;
}

interface LookupProps {
  Id: number;
  Name: string;
}

const lookupValues: LookupProps = {
  Id: 0,
  Name: "",
};

const nameValues: Name = {
  LastName: "",
  FirstName: "",
  MiddleName: "",
  Suffix: "",
};

const basicPersonalValues: BasicPersonal = {
  Nationality: lookupValues,
  Citizenship: lookupValues,
  BirthDate: "",
  BirthPlace: "",
  Gender: lookupValues,
  BloodType: lookupValues,
  CivilStatus: lookupValues,
  Religion: lookupValues,
  Weight: "",
  Height: "",
  MobileNo: "",
  TelephoneNo: "",
  Email: "",
};

const addressValues: Addresses = {
  unit: "",
  street: "",
  subdivision: "",
  barangay: "",
  city: "",
  zipCode: {
    id: 0,
    name: "",
  },
  landline: "",
  mobileNo: "",
  isPermanent: false,
};

const addressInformationValues: AddressInformation = {
  Addresses: [addressValues],
};

export const emloyeeBuilderPersonalValues: EmloyeeBuilderPersonalPayload = {
  NameEmployee: nameValues,
  BasicPersonal: basicPersonalValues,
  AddressInformation: addressInformationValues,
  Code: "",
  Guid: "",
  IsComplete: false,
};

export const useEmployeeBuilderPersonalForm = () =>
  useForm<EmloyeeBuilderPersonalPayload>({
    mode: "controlled",
    initialValues: emloyeeBuilderPersonalValues,
  });
